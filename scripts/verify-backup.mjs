import { createDecipheriv, scryptSync } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const file = process.argv[2];
if (!file) throw new Error("Folosire: node scripts/verify-backup.mjs backups/backup-....json.enc");
const passphrase = process.env.BACKUP_ENCRYPTION_KEY;
if (!passphrase) throw new Error("Setează BACKUP_ENCRYPTION_KEY în mediu.");
const envelope = JSON.parse(await readFile(file, "utf8"));
const key = scryptSync(passphrase, Buffer.from(envelope.salt, "base64"), 32);
const decipher = createDecipheriv("aes-256-gcm", key, Buffer.from(envelope.iv, "base64"));
decipher.setAuthTag(Buffer.from(envelope.auth_tag, "base64"));
const plaintext = Buffer.concat([
  decipher.update(Buffer.from(envelope.ciphertext, "base64")),
  decipher.final(),
]);
const payload = JSON.parse(plaintext.toString("utf8"));
console.log(
  JSON.stringify(
    {
      created_at: payload.created_at,
      table_counts: payload.table_counts,
      auth_users: payload.auth_users.length,
      storage_files: payload.storage.length,
    },
    null,
    2,
  ),
);
