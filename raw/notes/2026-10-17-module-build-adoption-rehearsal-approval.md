# Approval — isolated real-copy baseline adoption rehearsal

2026-10-17. User answered «давай» to the explicit question:
«Дозволяєш провести цю репетицію на новій тимчасовій копії твоєї бази — прийняти
початкову схему й застосувати дві міграції, без зміни оригіналу та прав доступу?»

Approved: a new disposable restore of retained local-media-copy-Ge2G92, verify
dump/assets and baseline catalog/data, stamp frozen 0000 under the migration lock,
apply committed 0001/0002, verify original columns and empty new ownership/job tables,
repeat check/apply and SELECT-only inventory. Preserve private evidence and remove
only newly owned temporary databases/containers. Follow f42848b runbook.

Not approved: original DB connection/migration, actual grants or owner decisions,
asset deletion, modifying/deleting retained capture, app startup against real accounts,
mail/AI effects, public cache cutover, deployment or push. The 42 owner candidates
remain unapproved. No new general-purpose adoption command or runtime behavior change.
