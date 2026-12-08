import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

const entriesToCopy = ['index.html', 'html', 'css', 'js', 'assets'];

for (const entry of entriesToCopy) {
  const srcPath = path.join(rootDir, entry);
  const destPath = path.join(distDir, entry);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing required static entry: ${entry}`);
  }
  fs.cpSync(srcPath, destPath, { recursive: true, force: true });
}

console.log('Static website built successfully to dist/');
