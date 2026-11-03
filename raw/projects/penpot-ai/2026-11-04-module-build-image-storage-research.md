# module.build image storage research — 2026-11-04

User: «як можемо збереження зображень покраити та оптимізувати».
Read-only production source/aggregate inspection. Current HEAD06b5cecb97398301cb29377f37cfaac04925c678.
No media conversion/deletion, writes to DB, app code change, dependency install, upload to third party or deployment.
Ready after inspection returned{"ok":true}.

## Aggregate file census

SHA-256 over regular UUID-named files in data/assets, no symlink traversal; ~404MB read, separate nice15 process,
35second remote timeout, read-only SQL with8second timeout. This is a live sequential census, not an atomic filesystem snapshot.
No names, asset IDs, actual hashes, or image content in output. Directory also contains four font files.
Exact duplicate count means byte-content equivalence by SHA-256, not unused/redundant logical references.

```text
{"physicalFiles": 400, "physicalBytes": 403553084, "uniqueContents": 202, "duplicateGroups": 62, "duplicateExtraFiles": 198, "duplicateExtraBytes": 148280956, "largestBytes": [20570022, 19271915, 19271915, 18870521, 18740905, 18373588, 14798146, 14798146, 11321399, 10830311]}
BEGIN
SET
[{"mtype":"image/png","files":363,"bytes":355075902,"largest":20570022}, 
 {"mtype":"image/jpeg","files":30,"bytes":47635238,"largest":9333874}, 
 {"mtype":"font/ttf","files":3,"bytes":532676,"largest":202760}, 
 {"mtype":"image/webp","files":3,"bytes":284212,"largest":203558}, 
 {"mtype":"font/otf","files":1,"bytes":25056,"largest":25056}]
COMMIT



```

403553084 physical bytes -148280956 repeated bytes =255272128 unique-content bytes;36.743854% potential payload saving.
198 extra physical copies across62duplicate groups;400files,202distinct contents. All are regular files;
hard-link inode sharing was not measured, so this is logical payload duplication, not measured reclaimable allocated blocks.
PNG355075902bytes/363rows (about88% of payload), JPEG47635238/30; largest file20570022bytes.
Savings are an upper bound before migration overhead, derivatives, tenant isolation choices and backup turnover.
Existing references/access/history must be preserved: no permission to delete duplicate IDs.

## Current code inspected live

packages/server/src/api.ts POST/assets validates file access/MIME/20MiB body, accepts dimensions from query,
generates fresh random UUID, saves original bytes. It does not perform content-addressed blob deduplication or generate render variants.
packages/server/src/assets.ts persists bytes by assetID, DBmetadata and grants; generic saves can overwrite an existing ID.
packages/server/src/asset-routes.ts checks mayReadAsset then serves original bytes; private,no-cache plus ETag304 already exists.
packages/app/src/workspace/assets.ts loads original bytes then decodes before reducing to requested display edge.
Thus viewport LOD exists now; older October notes saying no LOD are historical. LOD does not avoid original network download/initial decode.
packages/server/src/main.ts schedules daily unused asset sweep inside hourly maintenance.
assets.ts has30day age filter and database reference search including versions; sweep is not proof any particular asset is deletable.
Recovery-history refs, live/offline pending uploads and concurrent changes must survive any new cleanup design.

## Proposed sequence, not implemented

1. Finish offsite backup/restore plan separately; current30full local copies multiply growth.
2. Introduce immutable blob records keyed by SHA-256+size and assetID->blob association; retain all asset IDs, MIME, grants and history.
   Server hashes uploaded bytes, confirms equality when merging, atomically publishes bytes/metadata, handles concurrent identical uploads.
   Keep old live bytes until read/export/restore and migration verification pass. Avoid raw hard-linking mutable asset files.
   Physical sharing must not grant cross-tenant access or expose hash-existence lookup. Logical permissions remain per asset/file/team.
   Size accounting distinguishes physical unique storage from team quota usage. Migrate old files idempotently with rollback.
3. Generate bounded on-demand display variants e.g.256/512/1024/2048px, preserve original export/download/zoom source.
   Fit without cropping/enlarging; preserve transparency, intended colour management/orientation; test text/logos and animated inputs.
   WebP for display photos, lossless formats where exact graphics/alpha require it. Do not silently recompress all originals.
   Variants increase stored bytes while reducing network/decode/GPU work; cache budget/expiry and lazy generation cap that overhead.
   Derivative key includes source content hash, size, format, colour policy and encoder version; auth same as originals.
   One bounded low-priority conversion worker initially on2vCPU VPS; cap pixels/bytes/queue and benchmark before adding AVIF workload.
   Retain existing private ETag caching; no public CDN for private assets.
4. Keep safe cleanup; consider explicit reference index when scan cost warrants it, covering current docs, versions, trash and pending imports.
   Never delete based solely on absence from current canvas. Separate reproducible preview-cache eviction from original-media deletion.
5. Later private S3-compatible object storage for live originals/variants if local disk becomes binding;
   Storage Box is proposed for backups, not assumed suitable as browser media origin. External storage changes placement, not total bytes.
6. Measure physical unique bytes, logical/team usage, duplicate bytes, derivative bytes, ingress/deletions/net growth,
   network bytes on cold/warm document open and export correctness. No unsupported compression ratio promise.

Official encoder sources checked04.11:
https://sharp.pixelplumbing.com/api-output/ —WebP quality/lossless/alpha options; default conversion strips metadata/converts sRGB,
so explicit ICC/orientation/transparency policy is required for design assets.
https://sharp.pixelplumbing.com/api-resize/ —fit inside and withoutEnlargement supported.
These are feasibility sources, not a selected/installed dependency or benchmark result.

## Probe source

```python
from pathlib import Path
import hashlib,json,re,subprocess
from collections import defaultdict
root=Path('/opt/module.build-next/packages/server/data/assets')
groups=defaultdict(list)
for p in root.iterdir():
 if not p.is_file() or p.is_symlink() or not re.fullmatch(r'[a-f0-9-]{36}',p.name):continue
 h=hashlib.sha256()
 with p.open('rb') as f:
  for b in iter(lambda:f.read(1048576),b''):h.update(b)
 groups[h.hexdigest()].append(p.stat().st_size)
sizes=[n for g in groups.values() for n in g]
print(json.dumps({'physicalFiles':len(sizes),'physicalBytes':sum(sizes),'uniqueContents':len(groups),'duplicateGroups':sum(len(g)>1 for g in groups.values()),'duplicateExtraFiles':sum(len(g)-1 for g in groups.values()),'duplicateExtraBytes':sum(sum(g)-g[0] for g in groups.values()),'largestBytes':sorted(sizes,reverse=True)[:10]}))
sql="BEGIN READ ONLY; SET LOCAL statement_timeout='8s'; SELECT json_agg(t) FROM (SELECT mtype,count(*) AS files,sum(size) AS bytes,max(size) AS largest FROM assets GROUP BY mtype ORDER BY sum(size) DESC) t; COMMIT;"
r=subprocess.run(['docker','exec','-i','modulebuild-next-postgres-1','psql','-U','modulebuild','-d','modulebuild','-X','-A','-t','-v','ON_ERROR_STOP=1'],input=sql,text=True,capture_output=True)
print(r.stdout);print(r.stderr)

```
