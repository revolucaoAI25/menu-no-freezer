// Gera os PDFs (A5) dos materiais. Uso: node build.mjs [livro|cardapio-economica|...] [--png] [--so=12,13]
// Saída: ../public/<PASTA>/ (os nomes batem com src/config/entrega.ts).
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CSS } from './src/base.mjs';
import { CSS_LIVRO, livro } from './src/livro.mjs';
import { validar } from './src/receitas/index.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const RAIZ = dirname(fileURLToPath(import.meta.url));
const BUILD = join(RAIZ, '.build');
const SAIDA = join(RAIZ, '..', 'public', 'm-8f3c1a7e52d94b06');

const DOCS = {
  livro: ['150 Receitas para Congelar', livro, CSS_LIVRO],
};
try {
  const extra = await import('./src/docs.mjs');
  Object.assign(DOCS, extra.DOCS);
} catch (e) {
  if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e;
}

const { validarPlanos } = await import('./src/plano.mjs');
const { validarExtras } = await import('./src/extras.mjs');
const errosDados = [...validar(), ...validarPlanos(), ...validarExtras()];
if (errosDados.length) {
  console.log('✗ dados das receitas:\n  ' + errosDados.join('\n  '));
  process.exit(1);
}

const args = process.argv.slice(2);
const png = args.includes('--png');
const so = (args.find((a) => a.startsWith('--so=')) || '').slice(5).split(',').filter(Boolean).map(Number);
const quais = args.filter((a) => !a.startsWith('--'));
const lista = quais.length ? quais : Object.keys(DOCS);

mkdirSync(BUILD, { recursive: true });
mkdirSync(SAIDA, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 560, height: 794 } });
let erros = 0;

for (const id of lista) {
  if (!DOCS[id]) { console.log(`? ${id} não existe`); continue; }
  const [nome, fn, cssExtra = ''] = DOCS[id];
  const paginas = fn();
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${nome}</title><style>${CSS}${cssExtra}</style></head><body>${paginas.join('\n')}</body></html>`;
  const arqHtml = join(BUILD, `${id}.html`);
  writeFileSync(arqHtml, html);
  await page.goto('file://' + arqHtml, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  // Páginas que não cabem: compacta a fonte (c1, c2) e só então tira blocos opcionais (.opc, menor data-p primeiro).
  const ajustes = await page.evaluate(() => {
    const out = [];
    const passa = (inn) => inn.scrollHeight > inn.clientHeight + 1;
    document.querySelectorAll('.pg').forEach((pg, i) => {
      const inn = pg.querySelector('.in');
      if (!inn || !passa(inn)) return;
      pg.classList.add('c1');
      if (passa(inn)) { pg.classList.remove('c1'); pg.classList.add('c2'); }
      const opc = [...pg.querySelectorAll('.opc')].sort((a, b) => +a.dataset.p - +b.dataset.p);
      while (passa(inn) && opc.length) { opc.shift().remove(); out.push(`pág ${i + 1}: bloco opcional removido`); }
    });
    return out;
  });
  const estouros = await page.evaluate(() =>
    [...document.querySelectorAll('.pg')].flatMap((pg, i) => {
      const inn = pg.querySelector('.in');
      if (!inn) return [];
      const r = [];
      if (inn.scrollHeight > inn.clientHeight + 1) r.push(`pág ${i + 1}: conteúdo passa ${inn.scrollHeight - inn.clientHeight}px`);
      if (pg.scrollWidth > pg.clientWidth + 1) r.push(`pág ${i + 1}: largura passa ${pg.scrollWidth - pg.clientWidth}px`);
      return r;
    }),
  );
  const quebradas = await page.evaluate(() => [...new Set([...document.images].filter((im) => !im.naturalWidth).map((im) => im.src.split('/img/')[1]))]);
  if (ajustes.length) console.log(`  ${id}: ${ajustes.length} bloco(s) opcional(is) removido(s): ${ajustes.join('; ')}`);
  if (estouros.length || quebradas.length) {
    erros++;
    console.log(`✗ ${id}\n  ` + [...estouros, ...quebradas.map((s) => 'imagem: ' + s)].join('\n  '));
  }
  const arqPdf = join(BUILD, `${nome}.pdf`);
  await page.pdf({ path: arqPdf, width: '148mm', height: '210mm', printBackground: true, preferCSSPageSize: true });
  copyFileSync(arqPdf, join(SAIDA, `${nome}.pdf`));
  console.log(`✓ ${id}: ${paginas.length} páginas`);
  if (png) {
    rmSync(join(BUILD, 'png', id), { recursive: true, force: true });
    mkdirSync(join(BUILD, 'png', id), { recursive: true });
    const secs = await page.$$('.pg');
    for (let i = 0; i < secs.length; i++) {
      if (so.length && !so.includes(i + 1)) continue;
      await secs[i].screenshot({ path: join(BUILD, 'png', id, `${String(i + 1).padStart(3, '0')}.png`) });
    }
  }
}
await browser.close();
process.exit(erros ? 1 : 0);
