import fs from 'node:fs';
import path from 'node:path';

/**
 * Read the source code of a learner file, for the few tests that check *how*
 * something was written (e.g. "no JSX here", "no useEffect here").
 * moduleName is the folder name, e.g. "01-jsx-is-javascript".
 */
export function readSource(moduleName, fileName) {
  const base = process.env.SOLUTIONS ? 'solutions' : 'modules';
  return fs.readFileSync(path.join(process.cwd(), base, moduleName, fileName), 'utf8');
}
