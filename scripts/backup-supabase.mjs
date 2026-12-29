/**
 * Backup manual, criptat, pentru proiectul Supabase.
 *
 * Rulare:
 *   node scripts/backup-supabase.mjs
 *
 * Necesită în .env.local:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 *   BACKUP_ENCRYPTION_KEY (minim 32 de caractere, generată de tine)
 *
 * Fișierul rezultat conține date reale (inclusiv mesaje private), dar este
 * criptat AES-256-GCM. Nu îl urca în Git. Copiază-l într-un loc separat.
 */

import { createCipheriv, randomBytes, scryptSync } from "node:crypto";
import { mkdir, readdir, readFile, stat, unlink, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
for (const line of (await readFile(join(root, ".env.local"), "utf8")).split(/\r?\n/)) {
  const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (match && !process.env[match[1]]) {
    process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const passphrase = process.env.BACKUP_ENCRYPTION_KEY;
if (!url || !serviceKey) throw new Error("Lipsesc NEXT_PUBLIC_SUPABASE_URL sau SUPABASE_SERVICE_ROLE_KEY");
if (!passphrase || passphrase.length < 32) {
  throw new Error("Setează BACKUP_ENCRYPTION_KEY în .env.local (minim 32 de caractere).");
}

const admin = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

// Tabelele aplicației. View-urile public_* sunt derivate din acestea.
const TABLES = [
  "abuse_reports",
  "appointments",
  "audit_logs",
  "availability_exceptions",
  "availability_rules",
  "cabinets",
  "contact_messages",
  "conversation_participants",
  "conversations",
  "data_requests",
  "messages",
  "notification_preferences",
  "notifications",
  "platform_settings",
  "profiles",
  "psychologist_cabinets",
  "psychologist_profiles",
  "psychologist_specialties",
  "rate_limit_events",
  "specialties",
];
const PAGE_SIZE = 1000;

async function readTable(table) {
  const rows = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await admin
      .from(table)
      .select("*")
      .range(from, from + PAGE_SIZE - 1);
    if (error) throw new Error(`${table}: ${error.message}`);
    rows.push(...(data ?? []));
    if (!data || data.length < PAGE_SIZE) break;
  }
  return rows;
}

async function readAuthUsers() {
  const users = [];
  for (let page = 1; ; page += 1) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw new Error(`auth.users: ${error.message}`);
    users.push(
      ...data.users.map((user) => ({
        id: user.id,
        email: user.email,
        phone: user.phone,
        created_at: user.created_at,
        email_confirmed_at: user.email_confirmed_at,
        phone_confirmed_at: user.phone_confirmed_at,
        last_sign_in_at: user.last_sign_in_at,
        user_metadata: user.user_metadata,
        app_metadata: user.app_metadata,
      })),
    );
    if (data.users.length < 1000) break;
  }
  return users;
}

async function listStorageFiles(prefix = "") {
  const files = [];
  const { data, error } = await admin.storage
    .from("avatars")
    .list(prefix, { limit: 1000, offset: 0 });
  if (error) throw new Error(`storage avatars: ${error.message}`);
  for (const item of data ?? []) {
    const path = prefix ? `${prefix}/${item.name}` : item.name;
    if (item.id === null) {
      files.push(...(await listStorageFiles(path)));
      continue;
    }
    const downloaded = await admin.storage.from("avatars").download(path);
    if (downloaded.error) throw new Error(`storage avatars/${path}: ${downloaded.error.message}`);
    files.push({
      path,
      contentType: item.metadata?.mimetype ?? null,
      base64: Buffer.from(await downloaded.data.arrayBuffer()).toString("base64"),
    });
  }
  return files;
}

const [authUsers, avatarFiles, ...tableRows] = await Promise.all([
  readAuthUsers(),
  listStorageFiles(),
  ...TABLES.map((table) => readTable(table)),
]);

const payload = {
  format: "platforma-psihologi-backup-v1",
  created_at: new Date().toISOString(),
  table_counts: Object.fromEntries(TABLES.map((table, index) => [table, tableRows[index].length])),
  auth_users: authUsers,
  storage: avatarFiles,
  tables: Object.fromEntries(TABLES.map((table, index) => [table, tableRows[index]])),
};

const salt = randomBytes(16);
const iv = randomBytes(12);
const key = scryptSync(passphrase, salt, 32);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const ciphertext = Buffer.concat([
  cipher.update(JSON.stringify(payload), "utf8"),
  cipher.final(),
]);
const envelope = {
  format: "platforma-psihologi-backup-v1",
  created_at: payload.created_at,
  cipher: "aes-256-gcm",
  kdf: "scrypt",
  salt: salt.toString("base64"),
  iv: iv.toString("base64"),
  auth_tag: cipher.getAuthTag().toString("base64"),
  ciphertext: ciphertext.toString("base64"),
};

const stamp = new Date().toISOString().replace(/[:.]/g, "-");
const outDir = join(root, "backups");
await mkdir(outDir, { recursive: true });
const outFile = join(outDir, `backup-${stamp}.json.enc`);
await writeFile(outFile, JSON.stringify(envelope), { mode: 0o600 });

console.log(`Backup criptat: ${outFile}`);
console.log(`Tabele: ${TABLES.length}; utilizatori auth: ${authUsers.length}; fișiere avatars: ${avatarFiles.length}`);
console.log("Copiază fișierul într-un loc separat și păstrează BACKUP_ENCRYPTION_KEY.");

// Păstrează 90 de zile de backupuri locale; restul sunt eliminate.
const retentionDays = Number(process.env.BACKUP_RETENTION_DAYS ?? "90");
const cutoff = Date.now() - retentionDays * 24 * 60 * 60 * 1000;
for (const name of await readdir(outDir)) {
  if (!name.endsWith(".json.enc")) continue;
  const file = join(outDir, name);
  const info = await stat(file);
  if (info.mtimeMs < cutoff) await unlink(file);
}
