// Usage: npm run check 03        -> runs the tests for modules/03-*
//        npm run check 03 --watch -> re-runs on every save
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';

const [arg, ...rest] = process.argv.slice(2);
const modules = fs.readdirSync('modules').filter((d) => /^\d\d-/.test(d)).sort();

if (!arg) {
  console.log('\nWhich module? e.g.  npm run check 03\n');
  modules.forEach((m) => console.log('  ' + m));
  console.log('');
  process.exit(1);
}

const id = arg.padStart(2, '0');
const match = modules.find((m) => m.startsWith(id + '-'));
if (!match) {
  console.error(`No module starting with "${id}". Run "npm run check" to list them.`);
  process.exit(1);
}

const watch = rest.includes('--watch');
console.log(`\n▶ Checking modules/${match}\n`);
const result = spawnSync('npx', ['vitest', watch ? 'watch' : 'run', `modules/${match}/`], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

if (result.status === 0 && !watch) {
  console.log(`\n✅ ${match} passes. Before moving on: answer the "Explain it back" questions in modules/${match}/NOTES.md — out loud or in writing, no notes, no AI.\n`);
}
process.exit(result.status ?? 1);
