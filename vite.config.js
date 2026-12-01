import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

/**
 * When SOLUTIONS=1, any relative import made from a file inside modules/<name>/
 * is redirected to solutions/<name>/ if a file with that name exists there.
 * This lets mentors prove that every test is passable without touching the
 * learner's files. Learners never need this.
 */
function useSolutions() {
  const root = process.cwd();
  return {
    name: 'use-solutions',
    enforce: 'pre',
    resolveId(source, importer) {
      if (!process.env.SOLUTIONS || !importer || !source.startsWith('.')) return null;
      const modulesDir = path.join(root, 'modules') + path.sep;
      if (!importer.startsWith(modulesDir)) return null;
      const target = path.resolve(path.dirname(importer), source);
      const rel = path.relative(path.join(root, 'modules'), target);
      for (const ext of ['', '.js', '.jsx']) {
        const candidate = path.join(root, 'solutions', rel + ext);
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
      }
      return null;
    },
  };
}

export default defineConfig({
  plugins: [useSolutions(), react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./scripts/test-setup.js'],
    include: ['modules/**/*.test.{js,jsx}'],
    // Keep separate transform caches so learner runs and solution runs never mix.
    fsModuleCachePath: process.env.SOLUTIONS ? 'node_modules/.vitest-cache-solutions' : 'node_modules/.vitest-cache',
  },
});
