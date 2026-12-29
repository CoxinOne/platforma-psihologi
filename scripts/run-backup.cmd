@echo off
cd /d "%~dp0\.."
if not exist backups mkdir backups
"C:\Program Files\nodejs\node.exe" scripts\backup-supabase.mjs >> backups\backup.log 2>&1
