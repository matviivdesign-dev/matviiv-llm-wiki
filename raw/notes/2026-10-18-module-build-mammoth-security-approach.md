# Mammoth mitigation — selected approach, 2026-10-18

Use a Mammoth-scoped exact argparse 2.0.1 override, contingent on regression tests. This version
has no sprintf-js dependency and retains the v1 aliases used by Mammoth's actual CLI. Version 3
removed those aliases, so it is not a drop-in replacement. Keep Mammoth 1.13.0 and its browser bundle.
No fork, custom converter, patched node_modules or suppressed advisory.

Reviewed upstream argparse 2.0.1 source: its int converter uses Number + Number.isInteger, not the
regex conversion discussed in the newer 3.0.3 security changelog. This is a scoped source observation,
not a complete audit of argparse. The app's browser extractor does not use this CLI parser.
The replacement is outside Mammoth's declared ~1.0.3 range; compatibility must be project-tested,
with deprecation warnings retained and the override revisited when Mammoth changes its dependency.

Sources checked 2026-10-18:
- https://github.com/advisories/GHSA-hp3w-g68c-fv3c (no patched sprintf release listed).
- https://github.com/nodeca/argparse/blob/master/CHANGELOG.md (v3 removes v1 API; v3.0.3 int fix).
- https://raw.githubusercontent.com/nodeca/argparse/2.0.1/argparse.js (v1 aliases, Number int conversion).
- npm registry: Mammoth latest 1.13.0 depends on argparse ~1.0.3; argparse 2.0.1 has no dependencies.
