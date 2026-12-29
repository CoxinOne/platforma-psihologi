# Backup manual criptat

Planul Supabase Free **nu include backup automat**. Pentru un backup gratuit se poate rula scriptul local:

```powershell
node scripts/backup-supabase.mjs
```

Scriptul:

- exportă tabelele aplicației;
- exportă lista conturilor Auth (fără parole — Supabase nu le expune);
- exportă fișierele din bucketul `avatars`;
- criptează totul cu AES-256-GCM și scrie în `backups/`.

## Cheia

Cheia este `BACKUP_ENCRYPTION_KEY` din `.env.local`. Nu se urcă în Git.

**Copiază cheia și fișierul de backup în locuri separate** (de exemplu, manager de parole + hard disk extern). Fără cheie, backupul nu poate fi deschis.

## Verificare

```powershell
node scripts/verify-backup.mjs backups/backup-2026-12-29T13-36-21-540Z.json.enc
```

Comanda verifică integritatea și afișează doar numărul de rânduri, nu conținutul.

## Programare

Rulează scriptul săptămânal (de exemplu, duminică la 03:00) din Task Scheduler. Calculatorul trebuie să fie pornit.

Pe calculatorul curent există deja taskul **„Platforma Psihologi - backup criptat”**, programat duminică la 03:00. Rulează prin `scripts/run-backup.cmd` și scrie în `backups/backup.log`.

Se păstrează 90 de zile de backupuri locale.

## Limitări

- nu este backup nativ Supabase;
- nu include parole și factori MFA — după restaurare, conturile trebuie reconfirmate/resetate;
- nu înlocuiește un plan plătit cu backup automat/PITR;
- fișierul din `backups/` este ignorat de Git.
