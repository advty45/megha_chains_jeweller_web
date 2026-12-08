import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const jsFiles = [
  'server.mjs',
  'scripts/build.mjs',
  'scripts/lint.mjs',
  'js/data.js',
  'js/icons.js',
  'js/components.js',
  'js/main.js',
];

for (const relFile of jsFiles) {
  const fullPath = path.join(rootDir, relFile);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing JS file: ${relFile}`);
  }
  execFileSync(process.execPath, ['--check', fullPath], { stdio: 'inherit' });
}

const htmlFiles = [
  'index.html',
  'export.html',
  'html/collections.html',
  'html/catalogue.html',
  'html/experience-360.html',
  'html/about.html',
  'html/showroom.html',
];

for (const relHtml of htmlFiles) {
  const fullHtml = path.join(rootDir, relHtml);
  if (!fs.existsSync(fullHtml)) {
    throw new Error(`Missing HTML file: ${relHtml}`);
  }
  const htmlContent = fs.readFileSync(fullHtml, 'utf8');
  const htmlDir = path.dirname(fullHtml);
  const matches = htmlContent.matchAll(/(?:src|href)="([^"]+)"/g);
  for (const match of matches) {
    const target = match[1].split('?')[0].split('#')[0];
    if (
      !target ||
      target.startsWith('http://') ||
      target.startsWith('https://') ||
      target.startsWith('tel:') ||
      target.startsWith('downloads/')
    ) {
      continue;
    }
    if (target.startsWith('/')) {
      throw new Error(`Root-relative path forbidden for subpath compatibility in ${relHtml}: ${match[1]}`);
    }
    const resolved = path.resolve(htmlDir, target);
    if (!fs.existsSync(resolved)) {
      throw new Error(`Broken link in ${relHtml}: ${match[1]}`);
    }
  }
}

const cssFiles = ['css/variables.css', 'css/animations.css', 'css/styles.css'];
for (const relCss of cssFiles) {
  const fullCss = path.join(rootDir, relCss);
  if (!fs.existsSync(fullCss)) {
    throw new Error(`Missing CSS file: ${relCss}`);
  }
  const cssContent = fs.readFileSync(fullCss, 'utf8');
  const cssDir = path.dirname(fullCss);
  for (const match of cssContent.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)) {
    const rawTarget = match[2].trim();
    if (!rawTarget || rawTarget.startsWith('data:') || rawTarget.startsWith('http://') || rawTarget.startsWith('https://') || rawTarget.startsWith('#')) {
      continue;
    }
    const resolved = path.resolve(cssDir, rawTarget.split('?')[0].split('#')[0]);
    if (!fs.existsSync(resolved)) {
      throw new Error(`Broken CSS url() in ${relCss}: ${rawTarget}`);
    }
  }
}

const dataContent = fs.readFileSync(path.join(rootDir, 'js/data.js'), 'utf8');
const assetMatches = dataContent.matchAll(/'(assets\/(?:images|videos)\/[^']+)'/g);
for (const match of assetMatches) {
  const assetPath = path.join(rootDir, match[1]);
  if (!fs.existsSync(assetPath)) {
    throw new Error(`Missing asset referenced in js/data.js: ${match[1]}`);
  }
}

console.log('Static HTML, CSS, JS, and asset validation passed.');
