# module.build offsite backups — 2026-11-04

User: «Перед розширенням платної аудиторії потрібно змінити зберігання резервних копій і виміряти реальний приріст медіа. - як це зробити?»
Follow-up: «бекапи можемо десь інше зберігати наприклад?»

Read-only research; no purchase, credentials change, deletion, transfer, or deployment.
Production scripts/backup.sh re-read via SSH: sha2562df40700f803d4f5c64e1e1458f293edd7d2a5ae16d489a52b108a6216835ce5.
It already supports age encryption + SFTP using BACKUP_AGE_RECIPIENT/BACKUP_REMOTE/BACKUP_REMOTE_DIR,
BACKUP_REMOTE_KEEP default30, BACKUP_KEEP default30. Upload succeeds before local pruning;
script constructs full bundle, tar and encrypted archive locally, so transient disk space remains needed.
A count of30 backups is not a guaranteed30 days when deploy/manual runs add copies.
Current assets.saveAsset accepts uploadedBy but defaults null; previous aggregate found all400 rows null.
Future event attribution requires authenticated user/team/file mapping; never infer historical uploader from current file owner.

Official sources checked live:
- https://www.hetzner.com/storage/storage-box/bx11/ —1TB, FSN1/HEL1, SFTP, restic; live HTML JSON-LD and visually-hidden price both3.20EUR/month excluding VAT. Account checkout not obtained.
- https://docs.hetzner.com/storage/storage-box/access/access-ssh-rsync-borg/ —restic supported using SFTP backend.
- https://restic.readthedocs.io/en/stable/100_references.html —content-addressed repository, data encryption and chunk reuse.
- https://restic.readthedocs.io/en/stable/050_restore.html —restore snapshot or selected files to separate target.
- https://restic.readthedocs.io/en/stable/060_forget.html —retention policies, forget/prune, check; schedule prune apart from backups.

Proposed first migration, not an approved purchase:
Storage Box BX11 in HEL1 if available, separate location from existing FSN1 VPS; same provider/account remains shared risk.
Keep application/live media on present VPS; this is backup storage, not another app server or more live-media capacity.
Use existing encrypted SFTP upload first. Retain current copies until successful external download, decryption,
manifest verification and isolated PostgreSQL/app restore test including referenced media, permissions and secrets.
Persist decryption key outside VPS (e.g.1Password), separate from uploaded data.
After successful restore, propose2 local full copies and30 external full copies, with staging reserve and failure alerts.
Daily snapshots alone can lose up to about24hours of changes if server is lost; backup frequency should reflect recovery target.
Durable1GB media then approximates3GB local retained storage (live+2 copies), versus31GB, excluding temp archives and DB.
Existing~4.7GB backup footprint drops by actual deleted sizes only, not30x all disk usage.
Full copies still multiply remote storage. Later replace this pipeline with restic incremental/deduplicated encrypted backups
of media plus fresh consistent DB dumps/config, not newly age-encrypted full tar files fed into restic (poor deduplication).
Restic does not by itself make a changing DB/filesystem pair transactionally consistent; preserve/verify references at restore.

Media measurements plan, not implemented:
Daily persist physical media bytes/count, DB bytes, local/remote backup bytes, disk free, last successful backup and last restore test.
Track new accepted upload bytes and actual deletions separately; net size change is not total ingress.
Add authenticated team/user attribution for new uploads; count shared physical assets once globally and define team quota accounting.
Observe7–14days as initial sample, not guaranteed representative month; segment heavy render users and light editors.
Net growth/day=(media_end-media_start)/days, track recent/high-growth scenarios and DB/backup overhead separately.
Proposed alerts: no completed backup>26h for daily schedule, free disk<20%, forecast runway<14days.
Free-space runway with changing/full backups needs retention/staging model; not free/media-rate alone.
No new user decision, existing waiting entries for infra/billing remain.
