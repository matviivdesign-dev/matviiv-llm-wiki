# module.build server economics — 2026-11-03

User: «можеш розрахувати економіку module app відносто тих ресурсів сервера які в мене є коли вони закінчяться».

Read-only inspection of the production host over existing SSH access, about 21:29–21:36 UTC. No load test, deploy, service restart, deletion, pricing/billing change or purchase. Aggregate SQL used READ ONLY with an 8-second statement timeout; no names, email addresses, document bodies or secret values were collected. Local artifacts only.

Production HEAD 06b5cecb97398301cb29377f37cfaac04925c678; service started 2026-11-03 18:21:16 UTC, /ready ok, zero restarts. This is newer than yesterday's bd8ecc5 and its local audit checkout; earlier results are historical. No claim of auditing every change since then.

## Evidence

```json
{
  "at": "2026-11-03T21:31:04.106360+00:00",
  "machine": {
    "stdout": "2\n               total        used        free      shared  buff/cache   available\nMem:      3994267648  1238495232   537440256   151359488  2675851264  2755772416\nSwap:     2147479552    17465344  2130014208\nFilesystem       1B-blocks        Used   Available Use% Mounted on\n/dev/sda1      80279486464 18988998656 57992187904  25% /\n 21:31:04 up 3 days,  6:14,  1 user,  load average: 0.34, 0.21, 0.19\nActiveEnterTimestamp=Tue 2026-11-03 18:21:16 UTC\nMainPID=1182179\nNRestarts=0\nMemoryCurrent=394870784\nMemoryPeak=905908224\nCPUUsageNSec=528279598000\n06b5cecb97398301cb29377f37cfaac04925c678",
    "stderr": "",
    "code": 0
  },
  "data": {
    "stdout": "BEGIN\nSET\n{\"accounts\" : 5, \"files\" : 51, \"files_not_deleted\" : 39, \"assets\" : 400, \"asset_bytes\" : 403553007, \"db_bytes\" : 134524051, \"versions\" : 55, \"documents\" : 51}\n[{\"day\":\"2026-10-31\",\"assets\":27,\"bytes\":18880566,\"known_uploaders\":0}, \n {\"day\":\"2026-11-01\",\"assets\":83,\"bytes\":4609177,\"known_uploaders\":0}, \n {\"day\":\"2026-11-02\",\"assets\":113,\"bytes\":99709046,\"known_uploaders\":0}, \n {\"day\":\"2026-11-03\",\"assets\":177,\"bytes\":280354218,\"known_uploaders\":0}]\n[{\"relname\":\"chats\",\"n_live_tup\":19,\"bytes\":64151552}, \n {\"relname\":\"file_versions\",\"n_live_tup\":55,\"bytes\":46080000}, \n {\"relname\":\"documents\",\"n_live_tup\":51,\"bytes\":12034048}, \n {\"relname\":\"recents\",\"n_live_tup\":56,\"bytes\":368640}, \n {\"relname\":\"activity\",\"n_live_tup\":1111,\"bytes\":360448}, \n {\"relname\":\"active_minutes\",\"n_live_tup\":610,\"bytes\":335872}, \n {\"relname\":\"session\",\"n_live_tup\":11,\"bytes\":245760}, \n {\"relname\":\"team_members\",\"n_live_tup\":8,\"bytes\":196608}, \n {\"relname\":\"user\",\"n_live_tup\":5,\"bytes\":196608}, \n {\"relname\":\"assets\",\"n_live_tup\":400,\"bytes\":180224}, \n {\"relname\":\"asset_files\",\"n_live_tup\":266,\"bytes\":163840}, \n {\"relname\":\"asset_teams\",\"n_live_tup\":195,\"bytes\":147456}]\n[{\"table_name\":\"active_minutes\",\"column_name\":\"user_id\",\"data_type\":\"text\"}, \n {\"table_name\":\"active_minutes\",\"column_name\":\"minute\",\"data_type\":\"timestamp with time zone\"}, \n {\"table_name\":\"active_minutes\",\"column_name\":\"kind\",\"data_type\":\"text\"}, \n {\"table_name\":\"active_minutes\",\"column_name\":\"project_id\",\"data_type\":\"uuid\"}, \n {\"table_name\":\"documents\",\"column_name\":\"file_id\",\"data_type\":\"uuid\"}, \n {\"table_name\":\"documents\",\"column_name\":\"state\",\"data_type\":\"bytea\"}, \n {\"table_name\":\"documents\",\"column_name\":\"updated_at\",\"data_type\":\"timestamp with time zone\"}, \n {\"table_name\":\"documents\",\"column_name\":\"comments_indexed_at\",\"data_type\":\"timestamp with time zone\"}, \n {\"table_name\":\"file_versions\",\"column_name\":\"id\",\"data_type\":\"uuid\"}, \n {\"table_name\":\"file_versions\",\"column_name\":\"file_id\",\"data_type\":\"uuid\"}, \n {\"table_name\":\"file_versions\",\"column_name\":\"label\",\"data_type\":\"text\"}, \n {\"table_name\":\"file_versions\",\"column_name\":\"created_by\",\"data_type\":\"text\"}, \n {\"table_name\":\"file_versions\",\"column_name\":\"user_id\",\"data_type\":\"text\"}, \n {\"table_name\":\"file_versions\",\"column_name\":\"locked_by\",\"data_type\":\"text\"}, \n {\"table_name\":\"file_versions\",\"column_name\":\"state\",\"data_type\":\"bytea\"}, \n {\"table_name\":\"file_versions\",\"column_name\":\"size\",\"data_type\":\"integer\"}, \n {\"table_name\":\"file_versions\",\"column_name\":\"created_at\",\"data_type\":\"timestamp with time zone\"}, \n {\"table_name\":\"file_versions\",\"column_name\":\"expires_at\",\"data_type\":\"timestamp with time zone\"}]\n{\"max_connections\" : \"100\", \"connected\" : 11, \"shared_buffers\" : \"128MB\", \"work_mem\" : \"4MB\", \"stats_reset\" : null}\nCOMMIT",
    "stderr": "",
    "code": 0
  },
  "directories": {
    "stdout": "21258240\t/var/backups/module.build-next/2026-11-01-163651\n271740928\t/var/backups/module.build-next/2026-11-02-184546\n271831040\t/var/backups/module.build-next/2026-11-03-033006\n378531840\t/var/backups/module.build-next/2026-11-03-161105\n1978368\t/var/backups/module.build-next/2026-10-31-161701\n21250048\t/var/backups/module.build-next/2026-10-31-222155\n271831040\t/var/backups/module.build-next/2026-11-02-211742\n270458880\t/var/backups/module.build-next/2026-11-02-143504\n264601600\t/var/backups/module.build-next/2026-11-02-114215\n46518272\t/var/backups/module.build-next/2026-11-02-003113\n160976896\t/var/backups/module.build-next/2026-11-02-071031\n271740928\t/var/backups/module.build-next/2026-11-02-193615\n271740928\t/var/backups/module.build-next/2026-11-02-195345\n161284096\t/var/backups/module.build-next/2026-11-02-090645\n131751936\t/var/backups/module.build-next/2026-11-02-033002\n21286912\t/var/backups/module.build-next/2026-11-01-174058\n382050304\t/var/backups/module.build-next/2026-11-03-164936\n46632960\t/var/backups/module.build-next/2026-11-02-024912\n161189888\t/var/backups/module.build-next/2026-11-02-075956\n2519040\t/var/backups/module.build-next/2026-10-31-184422\n133505024\t/var/backups/module.build-next/2026-11-02-055023\n46632960\t/var/backups/module.build-next/2026-11-02-023354\n577622016\t/var/backups/module.build-next/2026-11-03-182044\n44290048\t/var/backups/module.build-next/2026-11-01-222210\n133693440\t/var/backups/module.build-next/2026-11-02-062121\n263647232\t/var/backups/module.build-next/2026-11-02-102209\n2486272\t/var/backups/module.build-next/2026-10-31-172839\n46632960\t/var/backups/module.build-next/2026-11-02-030109\n21422080\t/var/backups/module.build-next/2026-11-01-193029\n21250048\t/var/backups/module.build-next/2026-11-01-033006\n4722360320\t/var/backups/module.build-next\n8192\t/opt/module.build-next/packages/server/data/mail\n1851392\t/opt/module.build-next/packages/server/data/templates\n133402624\t/opt/module.build-next/packages/server/data/fonts\n404299776\t/opt/module.build-next/packages/server/data/assets\n14213120\t/opt/module.build-next/packages/server/data/library\n553779200\t/opt/module.build-next/packages/server/data",
    "stderr": "",
    "code": 0
  },
  "backup_settings": {
    "BACKUP_DIR": "/var/backups/module.build-next"
  },
  "services_configured": {
    "BACKUP_DIR": true,
    "SMTP_HOST": true,
    "SMTP_PORT": true,
    "SMTP_USER": true,
    "SMTP_PASSWORD": true,
    "SMTP_FROM": true
  },
  "backup_status": {
    "stdout": "Result=success\nExecMainStatus=0",
    "stderr": "",
    "code": 0
  },
  "daily_sysstat_summary": [
    {
      "day": "01",
      "samples": 144,
      "mean_busy_pct": 1.63,
      "p95_10min_busy_pct": 2.35,
      "max_10min_busy_pct": 5.9,
      "min_available_GB": 3.055,
      "eth0_tx_GB": 1.95
    },
    {
      "day": "02",
      "samples": 144,
      "mean_busy_pct": 2.45,
      "p95_10min_busy_pct": 4.51,
      "max_10min_busy_pct": 8.5,
      "min_available_GB": 2.286,
      "eth0_tx_GB": 4.602
    },
    {
      "day": "03",
      "samples": 129,
      "mean_busy_pct": 2.68,
      "p95_10min_busy_pct": 6.39,
      "max_10min_busy_pct": 9.86,
      "min_available_GB": 2.312,
      "eth0_tx_GB": 2.839
    }
  ],
  "usage": "BEGIN\nSET\n{\"user_keys\" : 0, \"team_keys\" : 0, \"doc_sum_bytes\" : 18351063, \"doc_max_bytes\" : 9651409, \"version_sum_bytes\" : 113717097}\n[{\"day\":\"2026-11-02\",\"active_people\":4,\"active_user_minutes\":328}, \n {\"day\":\"2026-11-03\",\"active_people\":4,\"active_user_minutes\":283}]\n{\"peak_tracked_users_same_minute\" : 3}\nCOMMIT\n",
  "prices": {
    "checked": "2026-11-03",
    "plan": "CPX22 inferred from hardware, billing not verified",
    "server_net_eur": 19.49,
    "ipv4_net_eur": 0.5,
    "total_net_eur": 19.99,
    "hetzner_backups_optional_net_eur": 3.898,
    "storagebox_1tb_optional_net_eur": 3.2,
    "cpx32_including_ipv4_net_eur": 35.99,
    "sources": [
      "https://www.hetzner.com/cloud/regular-performance/",
      "https://docs.hetzner.com/cloud/billing/faq/",
      "https://www.hetzner.com/storage/storage-box/bx11/",
      "https://docs.hetzner.com/cloud/servers/primary-ips/overview/"
    ],
    "limits": "VAT, actual invoice, cloud backups activation and actual plan not verified. CPX22 HTML combines CLOUD_124+CLOUD_21; Price incl. IPv4; do not add IPv4 twice."
  }
}
```

## Read code / interpretation

- Current scripts/backup.sh: full pg_dump(custom), cp -R data, .env and manifest; default BACKUP_KEEP=30. Effective backup.env sets BACKUP_DIR only. Timer daily 03:30 UTC, last service success. 30 retained bundles are copies, not 30 days: manual/deploy copies consume slots too. No BACKUP_REMOTE or BACKUP_AGE_RECIPIENT in that configuration. Hetzner-level backups could exist separately; console/invoice not inspected.
- Current full bundle about 0.578 GB, data 0.554 GB, assets 0.404 GB, PostgreSQL allocated 0.135 GB. Assets table records 0.280 GB created on Nov 3 up to snapshot. This is surviving asset rows by creation day, not a measured stable net daily disk-growth rate, not per-person uploads, and not an exhaustive ingress ledger. All uploaded_by fields null in this sample; do not infer ownership or uploader growth from them.
- Nightly backup first writes a new full copy then removes oldest. With remote encryption it additionally creates uncompressed tar and encrypted archive before removal; peak local space matters. No deletion or retention change made.
- Active-minute table counts recent tracked hand activity, not WebSocket connections/MAU/subscription seats. 5 accounts, 4 active per observed day, peak 3 people in one tracked minute. Background agents/idle clients could be absent. Day Nov 3 is partial. Sysstat samples are 10-minute averages, not instantaneous CPU peaks or p95 request latency.
- Current src/anthropic.ts: own/team/server API payer routes; user/team key table counts both zero, ANTHROPIC_API_KEY not present in inspected .env, no default data/anthropic directory. This does not establish the user's personal provider bill; local bridge/desktop subscriptions and other projects are outside server spend.
- Current bridge/src/blender.ts launches local Blender using BLENDER_BIN, returns image/video; no cloud GPU/Blender render tariff in this VPS estimate. GPU/canvas and local Blender are client-machine costs; resulting assets can still grow server storage and transfers.
- Server DB pool max=10, PostgreSQL max_connections=100. These are connection limits, not user capacities. Serialized in-process document state and event loop remain relevant. Live connection/document totals and per-request latency were not collected from authenticated admin endpoint.
- Prior Nov 2 local capacity evidence: 10/25/50/100 sessions, one account, one/ten files, 1000 synthetic rectangles/file,20 rounds; server peak RSS 0.339–0.687 GB; 100-session receipt median 374–394 ms, max 830–1331 ms. Darwin/arm64, short local tests, not this 2-vCPU Linux server or 100 real active customers. Source raw/projects/penpot-ai/2026-11-02-module-build-single-server-resources.md.

## Conditional model

Decimal GB throughout; filesystem total 80.279 GB, used 18.989 GB, available 57.992 GB. Difference between total-used and available is filesystem reserved/overhead, not available application capacity. Keep an additional operational reserve of 20% total =16.056 GB: additional headroom 41.936 GB, used threshold 60.925 GB.

Retain observed 30 chronological bundle sizes. Fixed initial use excluding these backups =14.267 GB. Initial future bundle size =latest observed 0.577622 GB. Assume one backup/day, constant net growth g GB/day of persistent copied media, no deletions, static other data/logs/DB/build caches. For day t, full bundle B(t)=B0+g*t. Before pruning the peak is fixed+g*t+sum(previous retained bundles)+B(t). For remote-encrypted-copy scenario add 3*B(t) instead of B(t), to account for bundle+tar+encrypted archive (compression ignored). Then append bundle and retain K newest. Hypothetical K=2 means starting with only the newest two retained; not applied to server. External storage has its own finite capacity; for first thresholds shown 1TB is not exhausted, and real compression/dedup may differ.

Values beyond first capacity crossing are unmet storage demand, not disk physically filling beyond capacity. The operational reserve crossing is an action threshold, not service failure. Actual exhaustion refers to available space for the deploy-owned workload; root-reserved filesystem space is excluded. Deploy backups more often than daily and DB/chat/history growth can bring the threshold earlier; cleanup can delay it. This is not an exact calendar prediction.

| Net copied growth/day | Days to 20% reserve | Days to available-space exhaustion |
|---|---:|---:|
| 0 MB | not reached | not reached |
| 10 MB | 105 | 155 |
| 50 MB | 33 | 43 |
| 100 MB | 24 | 29 |
| 280 MB | 15 | 18 |
| 300 MB | 14 | 17 |
| 1000 MB | 8 | 9 |

With no new data, old small backups gradually become current-sized copies: roughly 31.6 GB total used after 30 replacements, so no modeled disk exhaustion. With 100 MB/day and 2 local + remote encrypted copies, reserve at day74 and no-space at101; 280 MB/day yields27/37. Avoid claiming external backup eliminates local temporary-space needs.

## Unit economics assumptions

CPX22 assumed from 2 AMD Genoa vCPU/4GB/80GB (FSN1 metadata); exact plan/invoice not obtained. Public 19.99 EUR/month includes IPv4 and excludes VAT. Optional cloud snapshots/backups +3.898 EUR =23.888. Optional external Storage Box 1TB +3.20 EUR =23.19 without cloud backups. Public CPX32 4vCPU/8GB/160GB is35.99 including IPv4 before VAT; availability and actual rescale quotation unverified. Hardware upgrade is not required by current mean CPU utilization.

Hypothetical price20 EUR/customer/month, AI paid separately by customer, 100MB new retained media/customer/month, all customers present from day0, 30-day months. No adoption-growth assumption; paying accounts are not concurrent sessions. This is a sensitivity model, not chosen pricing or forecast revenue.

| Payers | Gross revenue EUR | Server cost/person EUR | Revenue minus server EUR | Days to disk reserve under 100MB/person/month |
|---:|---:|---:|---:|---:|
| 10 | 200 | 2.00 | 180.01 | 42 |
| 25 | 500 | 0.80 | 480.01 | 26 |
| 50 | 1000 | 0.40 | 980.01 | 19 |
| 100 | 2000 | 0.20 | 1980.01 | 14 |

Revenue minus server is NOT net profit. Further subtract provider AI spend paid by operator, storage/backup/email/domain, payment fees/refunds/taxes, support, acquisition and development. General contribution =N*(P*(1-fee_rate)-fixed_transaction_fee-AI_per_user-variable_support)-fixed_infrastructure-other_fixed_costs. Break-even ceil(fixed_costs/per_user_contribution) only if contribution>0. No reliable per-user AI/support cost collected.

Recommendations (not decisions/applied): external encrypted backup with restore verification; limit local copies only after trusted off-host recovery exists; avoid 30 redundant full media copies via incremental/deduplicated backup design; quotas metering before storage-heavy sale; load-test isolated comparable CPU/RAM at10/25/50/100 real/authenticated active workload profiles and track save p95, event-loop lag, available memory and I/O before marketing capacity. Proposed operational alerts: app one-core saturation, rising queues/save p95; available RAM below1GB sustained; disk available below20% or predicted runway<14days. Thresholds are proposed, not deployed.

No new cross-project decision. Theme: distinguish engineering gates, observed load, and conditional economic assumptions. Actual invoice remains pending in wiki/waiting.md.

## Reproducibility

Local-only artifacts in output/module-build-economics-2026-11-03: server-probe.json/.py, aggregate-usage.txt, daily-summary.json, prices.json, model.py/.json, module-economics.html, preview screenshots/check. The following model source and initial bundle sizes preserve the calculation even if output is absent from Git.

```json
[
  [
    "2026-10-31-161701",
    0.001978368
  ],
  [
    "2026-10-31-172839",
    0.002486272
  ],
  [
    "2026-10-31-184422",
    0.00251904
  ],
  [
    "2026-10-31-222155",
    0.021250048
  ],
  [
    "2026-11-01-033006",
    0.021250048
  ],
  [
    "2026-11-01-163651",
    0.02125824
  ],
  [
    "2026-11-01-174058",
    0.021286912
  ],
  [
    "2026-11-01-193029",
    0.02142208
  ],
  [
    "2026-11-01-222210",
    0.044290048
  ],
  [
    "2026-11-02-003113",
    0.046518272
  ],
  [
    "2026-11-02-023354",
    0.04663296
  ],
  [
    "2026-11-02-024912",
    0.04663296
  ],
  [
    "2026-11-02-030109",
    0.04663296
  ],
  [
    "2026-11-02-033002",
    0.131751936
  ],
  [
    "2026-11-02-055023",
    0.133505024
  ],
  [
    "2026-11-02-062121",
    0.13369344
  ],
  [
    "2026-11-02-071031",
    0.160976896
  ],
  [
    "2026-11-02-075956",
    0.161189888
  ],
  [
    "2026-11-02-090645",
    0.161284096
  ],
  [
    "2026-11-02-102209",
    0.263647232
  ],
  [
    "2026-11-02-114215",
    0.2646016
  ],
  [
    "2026-11-02-143504",
    0.27045888
  ],
  [
    "2026-11-02-184546",
    0.271740928
  ],
  [
    "2026-11-02-193615",
    0.271740928
  ],
  [
    "2026-11-02-195345",
    0.271740928
  ],
  [
    "2026-11-02-211742",
    0.27183104
  ],
  [
    "2026-11-03-033006",
    0.27183104
  ],
  [
    "2026-11-03-161105",
    0.37853184
  ],
  [
    "2026-11-03-164936",
    0.382050304
  ],
  [
    "2026-11-03-182044",
    0.577622016
  ]
]
```

```python
"""Conditional capacity model. GB = 1e9 bytes. No measured per-user CPU limit implied."""
import json,pathlib,math,datetime
BASE=pathlib.Path(__file__).parent
probe=json.loads((BASE/'server-probe.json').read_text())
rows=[]
for line in probe['directories']['stdout'].splitlines():
 size,path=line.split('\t')
 if '/var/backups/module.build-next/2026-' in path: rows.append((path.split('/')[-1],int(size)/1e9))
rows.sort()
TOTAL=80.279486464; USED=18.988998656; FREE=57.992187904
BACKUPS=sum(v for _,v in rows); OTHER=USED-BACKUPS
BUNDLE=max(v for _,v in rows); RESERVE=.2*TOTAL
LIMIT=USED+FREE-RESERVE

def runway(growth_gb_day,keep=30,backups_day=1,external=False,days=3650):
 queue=[v for _,v in rows][-keep:] if keep else []
 initial=OTHER+sum(queue)
 values=[{'day':0,'peak_gb':initial,'end_gb':initial}]
 reserve_day=full_day=None
 for day in range(1,days+1):
  peak=0
  for j in range(backups_day):
   t=day-1+(j+1)/backups_day
   b=BUNDLE+growth_gb_day*t
   # New full copy precedes retention. External encryption additionally stages tar and age archive.
   now=OTHER+growth_gb_day*t+sum(queue)+b*(3 if external else 1)
   peak=max(peak,now)
   queue.append(b)
   queue=queue[-keep:] if keep else []
  end=OTHER+growth_gb_day*day+sum(queue)
  values.append({'day':day,'peak_gb':peak,'end_gb':end})
  if reserve_day is None and peak>=LIMIT:reserve_day=day
  if full_day is None and peak>=USED+FREE:full_day=day
  if reserve_day and full_day and day>=180:break
 return {'growth_gb_day':growth_gb_day,'keep':keep,'backups_day':backups_day,'external':external,'reserve_day':reserve_day,'full_day':full_day,'day30':values[30], 'values':values[:181]}

scenarios=[runway(g) for g in [0,.01,.05,.1,.280354218,.3,1]]
external=[runway(g,2,1,True) for g in [.01,.05,.1,.280354218,.3,1]]
econ=[]
for n in [10,25,50,100]:
 r=runway(n*.1/30)
 econ.append({'payers':n,'price_eur':20,'revenue_eur':n*20,'hosting_eur':19.99,'hosting_per_payer_eur':19.99/n,'after_hosting_before_other_costs_eur':n*20-19.99,'growth_gb_month':n*.1,'reserve_day':r['reserve_day']})
out={'as_of':probe['at'],'units':'decimal GB','disk_total_gb':TOTAL,'used_gb':USED,'free_gb':FREE,'reserve_gb':RESERVE,'headroom_gb':FREE-RESERVE,'fixed_used_excluding_backups_gb':OTHER,'current_backups_gb':BACKUPS,'bundle_gb':BUNDLE,'initial_backups':rows,'threshold_used_gb':LIMIT,'scenarios':scenarios,'external_scenarios':external,'economics':econ}
(BASE/'model.json').write_text(json.dumps(out,indent=2))
print(json.dumps({**{k:v for k,v in out.items() if k not in ['initial_backups','scenarios','external_scenarios']},'scenarios':[{k:v for k,v in s.items() if k!='values'} for s in scenarios],'external':[{k:v for k,v in s.items() if k!='values'} for s in external]},indent=2))
assert runway(0)['reserve_day'] is None
assert runway(.1)['reserve_day']>runway(.3)['reserve_day']
assert runway(.1,2,1,True)['reserve_day']>runway(.1)['reserve_day']
assert runway(.1,30,4)['reserve_day']<=runway(.1)['reserve_day']

```
