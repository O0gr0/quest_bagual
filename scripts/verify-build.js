import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const dist = path.resolve('dist');

const expectedFiles = [
  'index.html',
  'ads.txt',
  'robots.txt',
  'sitemap.xml',
  'site.webmanifest',
  'favicon.svg',
  'favicon.ico',
  'icon-192.png',
  'apple-touch-icon.png',
  'caixas-de-colecao/index.html',
  'caixas-de-contrabando/index.html',
  'abrir-cargas/index.html',
  'producao-de-plantas/index.html',
  'producao-de-cristais/index.html',
  'sobre/index.html',
  'contato/index.html',
  'politica-de-privacidade/index.html',
  'termos-de-uso/index.html',
];

for (const rel of expectedFiles) {
  const full = path.join(dist, rel);
  assert.ok(fs.existsSync(full), `Missing file in dist: ${rel}`);
  assert.ok(fs.statSync(full).size > 0, `Empty file in dist: ${rel}`);
}

// Verify ads.txt exact content
const adsTxt = fs.readFileSync(path.join(dist, 'ads.txt'), 'utf-8').trim();
assert.equal(adsTxt, 'google.com, pub-9108511478177332, DIRECT, f08c47fec0942fa0');

// Verify ZERO non-www https://questbagual.site occurrences across all text files in dist/
const textFilesToCheck = [
  'index.html',
  'robots.txt',
  'sitemap.xml',
  'caixas-de-colecao/index.html',
  'caixas-de-contrabando/index.html',
  'abrir-cargas/index.html',
  'producao-de-plantas/index.html',
  'producao-de-cristais/index.html',
  'sobre/index.html',
  'contato/index.html',
  'politica-de-privacidade/index.html',
  'termos-de-uso/index.html',
];

for (const file of fs.readdirSync(path.join(dist, 'assets'))) {
  if (file.endsWith('.js') || file.endsWith('.css')) {
    textFilesToCheck.push(`assets/${file}`);
  }
}

for (const rel of textFilesToCheck) {
  const content = fs.readFileSync(path.join(dist, rel), 'utf-8');
  assert.ok(
    !content.includes('https://questbagual.site'),
    `Found non-www https://questbagual.site in dist/${rel}`
  );
}

// Verify prerendered canonical & title per folder with www
const sampleRouteHtml = fs.readFileSync(path.join(dist, 'abrir-cargas/index.html'), 'utf-8');
assert.ok(sampleRouteHtml.includes('<link rel="canonical" href="https://www.questbagual.site/abrir-cargas/" />'));
assert.ok(sampleRouteHtml.includes('<meta property="og:url" content="https://www.questbagual.site/abrir-cargas/" />'));

console.log('ALL WWW DOMAIN & BUILD ASSERTIONS PASSED.');
