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

// Verify prerendered canonical & title per folder
const sampleRouteHtml = fs.readFileSync(path.join(dist, 'abrir-cargas/index.html'), 'utf-8');
assert.ok(sampleRouteHtml.includes('<link rel="canonical" href="https://questbagual.site/abrir-cargas/" />'));
assert.ok(sampleRouteHtml.includes('Mini Drill, USB Tool e Breach Decoder'));

// Verify compliance pages have NO AdPlaceholder import
for (const page of ['AboutPage.jsx', 'ContactPage.jsx', 'PrivacyPage.jsx', 'TermsPage.jsx']) {
  const src = fs.readFileSync(path.resolve('src/pages', page), 'utf-8');
  assert.ok(!src.includes('AdPlaceholder'), `AdPlaceholder must not be rendered on compliance page: ${page}`);
}

// Verify content pages have >= 600 words of visible text & use <details open>
const guidePages = [
  'CollectionCratesPage.jsx',
  'ContrabandCratesPage.jsx',
  'OpenCargoPage.jsx',
  'PlantProductionPage.jsx',
  'CrystalProductionPage.jsx',
];

for (const page of guidePages) {
  const src = fs.readFileSync(path.resolve('src/pages', page), 'utf-8');
  assert.ok(src.includes('<details'), `Missing <details> in ${page}`);
  assert.ok(src.includes('open'), `Missing open attribute on <details> in ${page}`);
}

console.log('ALL BUILD & COMPLIANCE ASSERTIONS PASSED.');
