// Renderiza as capas de e-book da página: node materiais/site-capas/render-ebooks.cjs [pasta-saida]
// Saída padrão: public/img/ebooks/<id>.png (converter para webp com o script abaixo).
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const out = process.argv[2] || path.join(__dirname, '../../public/img/ebooks');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1400, height: 1200 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.join(__dirname, 'ebooks.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  const ids = await p.$$eval('.eb', (els) => els.map((e) => e.id));
  for (const id of ids) await p.locator('#' + id).screenshot({ path: path.join(out, id + '.png') });
  console.log(ids.join(' '));
  await b.close();
})();
