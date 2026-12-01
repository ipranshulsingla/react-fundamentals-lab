// Usage: npm run progress  -> one line per module showing how many tests pass
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const out = path.join(os.tmpdir(), `rfl-progress-${process.pid}.json`);
spawnSync('npx', ['vitest', 'run', '--reporter=json', `--outputFile=${out}`], {
  stdio: 'ignore',
  shell: process.platform === 'win32',
});

if (!fs.existsSync(out)) {
  console.error('Could not collect results. Try "npm test" to see what went wrong.');
  process.exit(1);
}

const report = JSON.parse(fs.readFileSync(out, 'utf8'));
fs.unlinkSync(out);

const byModule = {};
for (const m of fs.readdirSync('modules').filter((d) => /^\d\d-/.test(d)).sort()) {
  byModule[m] = { passed: 0, total: 0 };
}
for (const file of report.testResults) {
  const mod = path.relative('modules', file.name).split(path.sep)[0];
  if (!byModule[mod]) continue;
  for (const t of file.assertionResults) {
    byModule[mod].total += 1;
    if (t.status === 'passed') byModule[mod].passed += 1;
  }
  // A file that fails to even load (syntax error, missing export) reports 0 tests.
  if (file.assertionResults.length === 0) byModule[mod].total += 1;
}

console.log('\n  React Fundamentals Lab — progress\n');
let done = 0;
for (const [mod, { passed, total }] of Object.entries(byModule)) {
  const complete = total > 0 && passed === total;
  if (complete) done += 1;
  const bar = '█'.repeat(passed) + '░'.repeat(Math.max(total - passed, 0));
  console.log(`  ${complete ? '✅' : '⬜'} ${mod.padEnd(34)} ${bar} ${passed}/${total}`);
}
console.log(`\n  ${done}/${Object.keys(byModule).length} modules complete\n`);
