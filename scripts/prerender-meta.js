import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const BASE_URL = 'https://www.questbagual.site';

// shortcut: solid-brand PNG/ICO generator via stdlib zlib, replace with designed raster assets if custom art is needed
function makeCrcTable() {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[n] = c >>> 0;
  }
  return table;
}
const CRC_TABLE = makeCrcTable();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function createTacticalPng(size) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA

  const stride = size * 4 + 1;
  const raw = Buffer.alloc(stride * size);
  const border = Math.max(2, Math.floor(size * 0.1));

  for (let y = 0; y < size; y++) {
    const rowStart = y * stride;
    raw[rowStart] = 0;
    for (let x = 0; x < size; x++) {
      const p = rowStart + 1 + x * 4;
      const isBorder = x < border || x >= size - border || y < border || y >= size - border;
      const isCenter = x >= size * 0.35 && x < size * 0.65 && y >= size * 0.35 && y < size * 0.65;
      if (isBorder) {
        // Brand #F59E0B
        raw[p] = 0xf5;
        raw[p + 1] = 0x9e;
        raw[p + 2] = 0x0b;
        raw[p + 3] = 0xff;
      } else if (isCenter) {
        // Accent #10B981
        raw[p] = 0x10;
        raw[p + 1] = 0xb9;
        raw[p + 2] = 0x81;
        raw[p + 3] = 0xff;
      } else {
        // Canvas #0B0F19
        raw[p] = 0x0b;
        raw[p + 1] = 0x0f;
        raw[p + 2] = 0x19;
        raw[p + 3] = 0xff;
      }
    }
  }

  const idat = zlib.deflateSync(raw);
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    sig,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function createIcoFromPng(pngBuf, size = 32) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);

  const dir = Buffer.alloc(16);
  dir[0] = size;
  dir[1] = size;
  dir[2] = 0;
  dir[3] = 0;
  dir.writeUInt16LE(1, 4);
  dir.writeUInt16LE(32, 6);
  dir.writeUInt32LE(pngBuf.length, 8);
  dir.writeUInt32LE(22, 12);

  return Buffer.concat([header, dir, pngBuf]);
}

function ensurePhysicalIcons() {
  const icons = [
    { name: 'icon-192.png', buf: createTacticalPng(192) },
    { name: 'apple-touch-icon.png', buf: createTacticalPng(180) },
    { name: 'favicon.ico', buf: createIcoFromPng(createTacticalPng(32), 32) },
  ];

  for (const targetDir of [publicDir, distDir]) {
    if (!fs.existsSync(targetDir)) continue;
    for (const icon of icons) {
      fs.writeFileSync(path.join(targetDir, icon.name), icon.buf);
    }
  }
}

const ROUTES_META = [
  {
    folder: 'caixas-de-colecao',
    title: 'Caixas de Coleção em ROB RUN: Collection Table e Smuggler | Quest Bagual',
    description:
      'Saiba como funciona a Collection Table em ROB RUN, quais itens guardar em vez de vender avulso, como montar Caixas de Coleção e lucrar alto no Smuggler.',
  },
  {
    folder: 'caixas-de-contrabando',
    title: 'Caixas de Contrabando em ROB RUN: Onde Achar e Extração Anti-PvP | Quest Bagual',
    description:
      'Guia tático de Caixas de Contrabando em ROB RUN: locais de spawn, cuidados no transporte para evitar emboscadas PvP e como resgatar as melhores recompensas.',
  },
  {
    folder: 'abrir-cargas',
    title: 'Como Abrir Cargas em ROB RUN: Mini Drill, USB Tool e Breach Decoder | Quest Bagual',
    description:
      'Guia completo para Abrir Cargas em ROB RUN: diferenças entre Mini Drill, USB Hacking Tool e Breach Decoder, tempo, alcance do barulho e defesa do ponto.',
  },
  {
    folder: 'producao-de-plantas',
    title: 'Produção de Plantas em ROB RUN: Estufa no Hideout e Lucro Passivo | Quest Bagual',
    description:
      'Como montar a Produção de Plantas no Hideout em ROB RUN: estrutura da estufa, sementes, água, fertilizantes, ciclo de crescimento, colheita e venda segura.',
  },
  {
    folder: 'producao-de-cristais',
    title: 'Produção de Cristais em ROB RUN: Bancada, Refino e Defesa de Raid | Quest Bagual',
    description:
      'Guia completo da Produção de Cristais em ROB RUN: bancada química, precursores, etapas de preparo e refino, defesa contra raids e comparação com Plantas.',
  },
  {
    folder: 'sobre',
    title: 'Sobre o Quest Bagual — Guia Independente de ROB RUN',
    description:
      'Conheça o portal Quest Bagual, guia prático de ROB RUN criado por Diogenes Gerassi (Passo Fundo – RS) em parceria com o ecossistema DDG Project.',
  },
  {
    folder: 'contato',
    title: 'Contato & Sugestões de Guias | Quest Bagual — ROB RUN',
    description:
      'Entre em contato com a equipe do Quest Bagual (Passo Fundo – RS). Envie sugestões, correções de tabelas ou dúvidas sobre nossos guias de ROB RUN.',
  },
  {
    folder: 'politica-de-privacidade',
    title: 'Política de Privacidade e Cookies (LGPD) | Quest Bagual',
    description:
      'Política de Privacidade do portal Quest Bagual em conformidade com a LGPD: uso de localStorage para checklists e cláusula oficial dos cookies DART do Google AdSense.',
  },
  {
    folder: 'termos-de-uso',
    title: 'Termos de Uso | Quest Bagual — Guia Prático de ROB RUN',
    description:
      'Termos e Condições de Uso do portal Quest Bagual: natureza informativa dos guias de ROB RUN, direitos autorais e Foro da Comarca de Passo Fundo – RS.',
  },
];

ensurePhysicalIcons();

const baseHtmlPath = path.join(distDir, 'index.html');
if (!fs.existsSync(baseHtmlPath)) {
  console.error('Erro: dist/index.html nao encontrado.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');

for (const route of ROUTES_META) {
  const url = `${BASE_URL}/${route.folder}/`;
  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${route.description}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${url}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${route.title}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${route.description}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${url}" />`
    );

  const routeDir = path.join(distDir, route.folder);
  fs.mkdirSync(routeDir, { recursive: true });
  const targetFile = path.join(routeDir, 'index.html');
  fs.writeFileSync(targetFile, html, 'utf-8');
  console.log(`[prerender-meta] Gerado: dist/${route.folder}/index.html -> ${url}`);
}
