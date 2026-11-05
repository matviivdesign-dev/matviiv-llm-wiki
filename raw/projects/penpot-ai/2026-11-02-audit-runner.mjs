// Reproduce only against owned synthetic data. Requires Node 22, Docker,
// installed module.build-next dependencies and the audited revision.
import { mkdtempSync, readFileSync, writeFileSync, symlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const repo = process.env.MODULE_BUILD_REPO ?? '/Users/bogdanmatviiv/module.build-next';
const here = dirname(fileURLToPath(import.meta.url));
const revision = execFileSync('git', ['-C', repo, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
if (revision !== '7459fdfa028762a53718919c32373e46f7b4b383') throw Error('Use the audited revision; revalidate before testing a newer one');
const out = mkdtempSync(join(tmpdir(), 'module-build-audit-'));
symlinkSync(join(repo, 'node_modules'), join(out, 'node_modules'), 'dir');
const original = join(repo, 'packages/server/test/access.postgres.test.ts');
const fixture = readFileSync(original, 'utf8').replace(/(["'])(\.{1,2}\/[^"']+)\1/g, (_, quote, relative) => quote + resolve(dirname(original), relative) + quote);
writeFileSync(join(out, 'audit-access.test.ts'), fixture + '\n' + readFileSync(join(here, '2026-11-02-audit-access-probes.ts'), 'utf8'));
writeFileSync(join(out, 'vitest.config.ts'), 'export default { test: { include: ["audit-access.test.ts"], testTimeout: 20000, hookTimeout: 60000, fileParallelism: false, reporters: [["default", {silent: false}]] } };\n');
let runner = readFileSync(join(repo, 'scripts/persistence-postgres.ts'), 'utf8');
const a = runner.indexOf('  const command ='), b = runner.indexOf('  const child =', a);
if (a < 0 || b < 0) throw Error('Unexpected owned runner layout');
runner = runner.slice(0, a) + `  const command = ${JSON.stringify([join(repo, 'node_modules/vitest/vitest.mjs'), 'run', '--config', join(out, 'vitest.config.ts'), '-t', 'AUDIT'])};\n` + runner.slice(b);
writeFileSync(join(out, 'owned-runner.ts'), runner);
const env = { ...process.env, SMTP_HOST: '', MAIL_DIR: join(out, 'mail') + '/', ASSETS_DIR: join(out, 'assets') + '/' };
console.log('AUDIT revision', revision, 'artifacts', out);
for (const name of ['model', 'cycle']) {
  const script = readFileSync(join(here, `2026-11-02-audit-${name}-probe${name === 'model' ? 's' : ''}.ts`), 'utf8').replaceAll('/Users/bogdanmatviiv/module.build-next', repo);
  const target = join(out, `${name}.ts`);
  writeFileSync(target, script);
  execFileSync(process.execPath, [target], { cwd: out, env, stdio: 'inherit' });
}
// This is the repository's container lifecycle with only the test selection
// replaced. Its ownership guard and finally-based cleanup remain intact.
execFileSync(process.execPath, [join(out, 'owned-runner.ts')], { cwd: out, env, stdio: 'inherit' });
