# Private owner-review packet — evidence and decision boundary

2026-10-17. User continuation «далі»; plan captured in
`2026-10-17-module-build-owner-review-plan.md`. Reviewed application revision f42848b;
no tracked code changes, source DB connection, migrations, grants, push or deployment.

## Review scope and findings

The corrected inventory has 42 needs-review assets, referenced from six files in two
teams. None of these 42 has trustedTeams/uploader provenance. No asset has candidate
references in more than one team in this retained snapshot; a unique candidate still
does not prove ownership. Current and History references are explicitly distinguished.

Scoped local filename search found 15 .penpot templates under packages/server/data/templates
and one E2E archive under packages/e2e/out. No historical import-grant ledger was found
by that search; unrelated home files, old-service credentials, live Penpot, external
logs and remote archives were not searched. Current import code was read, not executed:
CLI emits file/count summaries; archive imports remap IDs. Source code is not proof
that a specific historical import occurred or which team was authorized.

Read-only bounded archive comparison: 16 archive files considered, 14 parsed, 2
unreadable/unsupported by the existing zip reader. Hashed 1,109 recognized objects/*
image entries; none exceeded the per-entry/aggregate limits. All archive outcomes
and content hashes are in private archive-evidence.json. Unsupported formats and
non-matching entry paths were not exhaustively searched. Archives were not extracted,
imported or executed; no license/ownership conclusion was inferred from names.

**11 of the 42 candidates have exact SHA-256 byte matches in the scanned archive
entries.** This corroborates content origin only, not target-team authorization or
license rights. The remaining 31 have no match in this limited scan, not proof of
an unknown origin everywhere. **Zero assets approved; no access rights changed.**

## Private offline packet

Created git-ignored directory, mode 0700:
`/Users/bogdanmatviiv/module.build-next/test-results/ownership-review-pO8wuZ/`.

- review.html: 42 numbered image cards, candidate team/project/file names and exact
  IDs, current/history reference counts, byte size/type/dimensions, asset hash and
  archive-match counts. All 42 safe raster previews are embedded; no external URLs,
  scripts, forms, application/API connection or automatic decision persistence.
- review.json: 42 exact asset IDs/hashes, candidate team IDs and reference context;
  every decision/reviewer remains null, approvedTeamIds/evidence empty, applyAllowed=false.
  Bound to retained dump/inventory hashes. This is not executable grant input.
- archive-evidence.json, summary.json and the one-off preparation script.

HTML/JSON report files are 0600; they contain private names/images/relationships and
must not be published or committed. Packet JSON SHA-256:
c7e63908c6b6f7f46cacb3d7f91621947cc8dec93b1fd2d0570fe5a71f2444a7.
Number-to-ID mapping is fixed for this packet; future packets may number differently.

Metadata came from a new owned loopback PostgreSQL 17.6 restore of the retained dump,
using SELECT-only credentials after restore. Queried only six file/project/team labels
and 42 asset metadata rows, not user contact/session credentials. All 26 table row
signatures matched before/after; retained dump/assets SHA-256 verification passed.
Temporary DB/container removed; original service was not connected. No journal stamp.

Headless Chromium opened the local HTML: 42 cards, 42 successfully decoded previews,
zero external network requests and zero page errors. Packet assertions verified unique
asset IDs and all decisions unapproved. No application unit/PG suites rerun because
runtime/tests were unchanged. This is report QA, not application security/UI certification.

## Required owner input

User should inspect the private packet and identify exact numbered assets, approved
target team(s) and basis, or explicitly keep uncertain items closed. A single reply
can cover multiple exact numbers when all displayed mappings are reviewed. Record
the reviewer/date, packet hash and selected IDs; do not interpret «далі», a content
match, or a document reference as approval. A reviewed mapping would still need its
own isolated grant rehearsal; original rollout remains separately authorized.
