# Drizzle tooling mitigation choice — 2026-10-18

Registry inspection reports stable drizzle-kit latest 0.31.11, already installed; it still declares
the deprecated esm-loader. 1.0 tags are beta/RC and would broaden migration compatibility scope.
Retain Drizzle/ORM versions and legacy loader for now; pilot a narrow override of core-utils' esbuild
0.18.20 to 0.25.12, already used by installed drizzle-kit directly. This is a project-reviewed
compatibility override outside the loader's original range, not a claim of upstream loader support.

Require: old/new serve-CORS regression on an owned loopback fixture; core-utils async/sync transforms;
actual Drizzle CLI generation with current schema/history yielding no new migration, then an isolated
synthetic schema addition yielding only its expected SQL; existing owned PostgreSQL migration suite.
No production schema edit, beta upgrade, parent downgrade, removal of the deprecated loader or audit waiver.
Sources: npm metadata fetched 2026-10-18; installed core-utils declarations and drizzle-kit manifest;
https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99
https://orm.drizzle.team/docs/drizzle-kit-generate
