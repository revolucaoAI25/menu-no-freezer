// Renderiza as capas ilustrativas do site: node materiais/site-capas/render.cjs
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 450, height: 630 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.join(__dirname, 'capas.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  const out = process.argv[2] || path.join(__dirname, 'out');
  require('fs').mkdirSync(out, { recursive: true });
  for (const id of ['livro', 'cardapio', 'lista', 'congelamento']) {
    await p.locator('#' + id).screenshot({ path: path.join(out, id + '.png') });
  }
  await b.close();
})();
