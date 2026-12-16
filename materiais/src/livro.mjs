// Livro "150 Receitas para Congelar".
import { C, CAT, CSS as _CSS, callout, chefDiz, esc, icone, img, lista, md, pagina } from './base.mjs';
import { CAPITULOS, RECEITAS } from './receitas/index.mjs';

const TROCA = { lactose: 'Sem lactose', vermelha: 'Sem carne vermelha', porco: 'Sem porco', pimenta: 'Sem pimenta', cebola: 'Cebola aparente', outros: 'Outras trocas' };
const meses = (m) => (m === 1 ? '1 mês' : `${m} meses`);
import { nutriReceita } from './nutri.mjs';
const porcoes = (r) => r.rend || `${r.p} porções`;

/**
 * Capa editorial. titulo aceita <br> e [palavra] para o destaque com pincelada.
 * itens: até 3 pares [icone, texto] da faixa "o que tem dentro". cor: cor de acento do documento.
 * kicker: frase manuscrita acima do título. pos: object-position da foto.
 */
export const capaLivro = ({ titulo, sub, foto, faixa, selo, itens = [], cor = C.laranja, kicker = 'feito pela Chef Ju', pos = 'center 35%' }) => {
  const tit = titulo.replace(/\[(.+?)\]/g, `<span class="cv-hl"><span>$1</span><svg viewBox="0 0 200 24" preserveAspectRatio="none"><path d="M3 15 C40 6 90 20 130 11 S185 8 197 13 L196 21 C150 17 100 24 60 20 S12 22 4 22Z" fill="${C.mel}"/></svg></span>`);
  const pontos = Array.from({ length: 30 }, (_, i) => `<circle cx="${(i % 6) * 9 + 3}" cy="${Math.floor(i / 6) * 9 + 3}" r="1.3"/>`).join('');
  return `<section class="pg cv" style="background:${C.cremeCl};--cv:${cor}">
  <div class="cv-foto"><img src="${img(foto)}" style="object-position:${pos}"/></div>
  <div class="cv-veu"></div>
  <svg class="cv-onda" viewBox="0 0 600 70" preserveAspectRatio="none">
    <path d="M0 34 C110 8 210 52 330 30 S520 2 600 22 V70 H0Z" fill="${cor}" opacity=".9"/>
    <path d="M0 44 C130 22 240 62 360 42 S530 22 600 36 V70 H0Z" fill="${C.cremeCl}"/>
  </svg>
  <div class="cv-logo"><img src="${img('logo-icone.png')}"/><span>Menu no<br><b>Freezer</b></span></div>
  ${selo ? `<div class="cv-selo"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="${cor}"/><circle cx="50" cy="50" r="41" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 3" opacity=".85"/></svg><div><b>${selo[0]}</b><span>${selo[1]}</span></div></div>` : ''}
  <svg class="cv-pontos" viewBox="0 0 54 45" fill="${cor}" opacity=".35">${pontos}</svg>
  <div class="cv-txt">
    <p class="cv-faixa"><i></i>${faixa}</p>
    <p class="pincel cv-kicker">${kicker}</p>
    <h1>${tit}</h1>
    <p class="cv-sub">${sub}</p>
    ${itens.length ? `<div class="cv-itens">${itens.map(([ic, t]) => `<div><span>${icone(ic, '#fff')}</span><p>${t}</p></div>`).join('')}</div>` : ''}
  </div>
  <div class="cv-pe">
    <div class="cv-ass"><img src="${img('chef-retrato.webp')}"/><span>por <b>Chef Ju</b><br>Método do Cardápio Sob Medida</span></div>
    <span class="cv-uso">Uso pessoal<br>proibida a distribuição</span>
  </div>
</section>`;
};

export const CSS_CAPA = /* css */ `
.cv{overflow:hidden}
.cv-foto{position:absolute;left:0;top:0;width:148mm;height:121mm;overflow:hidden}
.cv-foto img{width:100%;height:100%;object-fit:cover}
.cv-veu{position:absolute;left:0;top:0;width:148mm;height:34mm;background:linear-gradient(180deg,rgba(21,36,48,.45),rgba(21,36,48,0))}
.cv-onda{position:absolute;left:0;top:105mm;width:148mm;height:17mm;display:block}
.cv-logo{position:absolute;left:11mm;top:10mm;display:flex;align-items:center;gap:2.2mm;background:#fffffff5;border-radius:10mm;padding:1.5mm 4mm 1.5mm 2.2mm;box-shadow:0 1mm 3mm rgba(0,0,0,.18)}
.cv-logo img{height:7.2mm}
.cv-logo span{font-weight:900;font-size:9.2pt;line-height:1;color:${C.petroleo}}
.cv-logo b{color:${C.teal}}
.cv-selo{position:absolute;right:10mm;top:93mm;width:30mm;height:30mm;transform:rotate(-8deg);filter:drop-shadow(0 1.2mm 2.4mm rgba(0,0,0,.28));z-index:3}
.cv-selo svg{position:absolute;inset:0;width:100%;height:100%}
.cv-selo div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center;line-height:1}
.cv-selo b{font-weight:900;font-size:20pt;letter-spacing:-.03em}
.cv-selo span{font-weight:900;font-size:6.2pt;letter-spacing:.14em;margin-top:.9mm}
.cv-pontos{position:absolute;right:10mm;bottom:19mm;width:19mm;height:16mm}
.cv-txt{position:absolute;left:12mm;right:12mm;top:122mm}
.cv-faixa{display:flex;align-items:center;gap:2mm;font-weight:900;font-size:6.6pt;letter-spacing:.22em;text-transform:uppercase;color:${C.petroleo}99}
.cv-faixa i{width:7mm;height:.6mm;border-radius:1mm;background:var(--cv)}
.cv-kicker{font-size:13pt;color:var(--cv);margin-top:2.4mm;line-height:1;filter:brightness(.88)}
.cv h1{font-size:30pt;line-height:1;letter-spacing:-.03em;color:${C.petroleo};margin-top:1.4mm;max-width:104mm}
.cv-hl{position:relative;display:inline-block;z-index:0}
.cv-hl svg{position:absolute;left:-1.2mm;right:-1.2mm;bottom:-.6mm;height:4.6mm;width:calc(100% + 2.4mm);z-index:-1}
.cv-sub{margin-top:2.8mm;font-size:9.2pt;line-height:1.48;color:${C.petroleo}d0;font-weight:600;max-width:112mm}
.cv-itens{display:flex;gap:2mm;margin-top:3.6mm}
.cv-itens>div{flex:1;display:flex;align-items:center;gap:1.8mm;background:#fff;border:.3mm solid ${C.cremeEsc};border-radius:2.6mm;padding:1.6mm 2mm}
.cv-itens span{flex-shrink:0;width:6.4mm;height:6.4mm;border-radius:50%;background:var(--cv);display:grid;place-items:center}
.cv-itens .icn{width:3.6mm;height:3.6mm;vertical-align:0}
.cv-itens p{font-size:6.8pt;line-height:1.2;font-weight:800;color:${C.petroleo}}
.cv-pe{position:absolute;left:0;right:0;bottom:0;height:14mm;background:${C.petroleo};display:flex;align-items:center;justify-content:space-between;padding:0 12mm;color:#fff}
.cv-pe::before{content:'';position:absolute;left:0;right:0;top:0;height:1mm;background:linear-gradient(90deg,${C.teal} 0 33%,${C.laranja} 33% 66%,${C.mel} 66%)}
.cv-ass{display:flex;align-items:center;gap:2.2mm;font-size:6.6pt;line-height:1.3;color:#ffffffcc;font-weight:700}
.cv-ass b{color:#fff;font-weight:900}
.cv-ass img{width:8.4mm;height:8.4mm;border-radius:50%;object-fit:cover;border:.5mm solid ${C.mel}}
.cv-uso{font-size:5.8pt;line-height:1.35;text-align:right;letter-spacing:.06em;text-transform:uppercase;color:#ffffff88;font-weight:800}
`;

export function paginaReceita(r, n) {
  const cat = CAT[r.cat];
  const vars = `--ac:${cat.cor};--tx:${cat.tx};--cl:${cat.cl}`;
  const ing = r.ing.map((i) => (i[0].startsWith('#') ? `<li class="gr">${esc(i[0].slice(1).trim())}</li>` : `<li><span>${md(esc(i[0]))}</span></li>`)).join('');
  const trocas = Object.entries(r.tr || {}).filter(([, v]) => v);
  const foto = r.foto ? `<img class="foto" src="${img('rec/' + r.foto)}" style="height:${r.fotoAlt || 50}mm;object-position:${r.fotoPos || 'center'}"/>` : '';
  const conteudo = `
    ${foto}
    <div class="rc-top"><div style="min-width:0">
      <p class="eb" style="color:${cat.tx}">${cat.nome} · ${r.o}</p>
      <h1 style="margin-top:1mm">${esc(r.nome)}</h1>
      <p style="margin-top:1.4mm;font-size:9pt;line-height:1.45;color:${C.petroleo}cc">${md(r.d)}</p>
    </div><span class="rc-num">${r.num}</span></div>
    <div class="rc-info">
      <span class="chip">${icone('relogio')} ${r.t} min</span>
      <span class="chip">${icone('pessoas')} ${porcoes(r)}</span>
      <span class="chip">${icone('floco')} ${meses(r.fz)} no freezer</span>
      <span class="chip">${icone('nivel')} ${r.n}</span>
      ${(() => { const nu = r.prot ? { prot: r.prot, kcal: r.kcal } : nutriReceita(r); return `<span class="chip" style="background:var(--ac);color:#fff">≈ ${nu.prot} g de proteína${nu.kcal ? ` · ${nu.kcal} kcal` : ''} por porção</span>`; })()}
    </div>
    <div class="rc-cols">
      <div><p class="rc-tit">Ingredientes</p><ul class="ing">${ing}</ul></div>
      <div><p class="rc-tit">Modo de preparo</p><ol class="passos">${r.prep.map((t) => `<li><span>${md(t)}</span></li>`).join('')}</ol></div>
    </div>
    <div style="margin-top:1.5mm;display:flex;flex-direction:column;gap:2.2mm">
      <div class="fz"><div class="a"><p class="tt">${icone('floco')} Para congelar</p>${md(r.c)}</div><div class="b"><p class="tt">${icone('chama')} Na hora de comer</p>${md(r.a)}</div></div>
      ${r.dica ? `<div class="opc" data-p="2">${chefDiz('Dica da Chef Ju', r.dica)}</div>` : ''}
      ${trocas.length ? `<p class="trocas opc" data-p="1"><b>Trocas:</b> ${trocas.map(([k, v]) => `<b>${TROCA[k]}:</b> ${md(v)}`).join(' · ')}</p>` : ''}
    </div>`;
  return pagina(conteudo, { n, cls: 'rc', estilo: vars, marca: `${cat.nome}` });
}

export function aberturaCapitulo(cap, recs, n, idx) {
  const cat = CAT[cap.id];
  return `<section class="pg" style="background:${cat.cor}">
    <img src="${img('cap/' + cap.foto)}" style="position:absolute;left:0;top:0;width:148mm;height:104mm;object-fit:cover"/>
    <div style="position:absolute;left:0;right:0;top:70mm;height:35mm;background:linear-gradient(transparent,${cat.cor})"></div>
    <div style="position:absolute;left:12mm;right:12mm;top:92mm;color:#fff">
      <p style="font-weight:900;font-size:44pt;line-height:.9;color:#ffffffd0">${String(idx).padStart(2, '0')}</p>
      <p style="font-weight:900;font-size:7pt;letter-spacing:.22em;text-transform:uppercase;color:#ffffffe0;margin-top:1.6mm">Capítulo ${idx} · ${recs.length} receitas</p>
      <h1 style="color:#fff;font-size:24pt;margin-top:.8mm">${cap.titulo}</h1>
      <p style="margin-top:2.4mm;font-size:9.2pt;line-height:1.5;color:#fffffff0;font-weight:600">${cap.intro}</p>
      <div style="margin-top:3.6mm;columns:2;column-gap:5mm;font-size:7.3pt;line-height:1.5;color:#fff">
        ${recs.map((r) => `<p style="break-inside:avoid;display:flex;gap:1.6mm;margin:0"><b style="min-width:5.5mm;opacity:.85">${r.num}</b><span>${esc(r.nome)}</span></p>`).join('')}
      </div>
    </div>
    <div class="pe" style="color:#ffffffcc"><span></span><span class="n" style="background:#ffffff33;color:#fff">${n}</span></div>
  </section>`;
}

/** Monta o livro. Devolve as páginas (HTML). */
export function livro() {
  const pags = [];
  const caps = CAPITULOS.map((c) => ({ ...c, recs: RECEITAS.filter((r) => r.cat === c.id) })).filter((c) => c.recs.length);
  const total = RECEITAS.length;

  // numeração: capa(1) carta(2) como usar(3) regras(4) sumário(5-6) → capítulos
  const SUMARIO = 3;
  let n = 4 + SUMARIO + 1;
  for (const c of caps) {
    c.pg = n++;
    for (const r of c.recs) r.pg = n++;
  }

  pags.push(capaLivro({ titulo: `${total} Receitas<br>para [Congelar]`, sub: 'Práticas, saudáveis e econômicas. Cada uma com rendimento, tempo de freezer e o jeito certo de reaquecer.', foto: 'capa-livro.jpg', faixa: 'Livro de receitas', selo: [String(total), 'RECEITAS'], kicker: 'o caderno da Chef Ju', cor: C.laranja, itens: [['livro', '8 capítulos, do frango às sopas'], ['floco', 'Tempo de freezer em cada uma'], ['troca', 'Trocas para restrições']] }));

  pags.push(pagina(`
    <img class="foto" src="${img('chef-livro.webp')}" style="height:74mm;object-position:center 28%"/>
    <div><p class="eb">Boas-vindas</p><h1 style="margin-top:1.2mm">Oi, aqui é a Chef Ju</h1></div>
    <p class="lead">Este livro é o caderno que eu levei 12 anos para escrever. São as receitas que eu cozinho, congelo e sirvo na minha casa, testadas para **sair do freezer com cara de comida feita na hora**.</p>
    <p>Você vai encontrar os clássicos que todo mundo ama (strogonoff, escondidinho, feijoada, lasanha) e também receitas de outros cantos do mundo que usam ingrediente de mercado comum: curry indiano, chili mexicano, frango teriyaki, goulash húngaro. Tudo com quantidades exatas, passo a passo curto e o jeito certo de congelar e reaquecer.</p>
    <p>Você **não precisa** fazer as ${total}. O seu Cardápio Sob Medida já escolheu as receitas do seu mês. Este livro é para quando você quiser trocar um prato, repetir o que a família amou ou simplesmente variar.</p>
    <p class="pincel" style="font-size:15pt;color:${C.larEsc};margin-top:1mm">Com carinho, Ju</p>`, { n: 2 }));

  pags.push(pagina(`
    <div><p class="eb">Antes de começar</p><h1 style="margin-top:1.2mm">Como usar este livro</h1></div>
    <div class="g2">
      <div class="box b-creme"><h3>${icone('relogio', C.teal)} Tempo</h3><p class="small" style="margin-top:.8mm">Tempo total de preparo, do corte até a panela desligada.</p></div>
      <div class="box b-creme"><h3>${icone('pessoas', C.teal)} Porções</h3><p class="small" style="margin-top:.8mm">Porções de adulto. **8 porções = 2 refeições para 4 pessoas.**</p></div>
      <div class="box b-creme"><h3>${icone('floco', C.teal)} No freezer</h3><p class="small" style="margin-top:.8mm">Quanto tempo o prato mantém sabor e textura a −18 °C.</p></div>
      <div class="box b-creme"><h3>${icone('nivel', C.teal)} Nível</h3><p class="small" style="margin-top:.8mm">Muito fácil, Fácil ou Médio. Nenhuma receita pede técnica difícil.</p></div>
    </div>
    <h2>Medidas usadas</h2>
    ${lista(['**1 xícara (chá)** = 240 ml · farinha de trigo: 120 g · arroz cru: 190 g', '**1 colher (sopa)** = 15 ml · **1 colher (chá)** = 5 ml', '**1 caixinha de creme de leite** = 200 g · **1 lata de tomate pelado** = 400 g', '**1 cebola média** ≈ 150 g · **1 dente de alho** ≈ 5 g'])}
    <h2>Para mais ou menos pessoas</h2>
    <p>As receitas rendem 8 porções. **Para 2 pessoas**, faça metade (vira 2 refeições). **Para 5 ou 6**, multiplique por 1,5. Tempo de cozimento quase não muda; só a panela precisa ser maior.</p>
    ${callout('dica', 'Trocas no rodapé', 'Cada receita mostra no final as trocas para quem não come lactose, carne vermelha, porco, pimenta ou cebola aparente. O Guia de Substituições (bônus) tem a lista completa.')}`, { n: 3 }));

  pags.push(pagina(`
    <div><p class="eb">As 6 regras de ouro</p><h1 style="margin-top:1.2mm">Para a comida sair do freezer perfeita</h1></div>
    ${[
      ['Cozinhe um pouco menos', 'Legumes, massas e arroz terminam de cozinhar ao reaquecer. Tire do fogo **2 a 3 minutos antes** do ponto.'],
      ['Esfrie rápido', 'No máximo **2 horas** fora da geladeira. Espalhe em travessas rasas ou coloque a panela em banho de água com gelo.'],
      ['Porções do tamanho de uma refeição', 'Congele o que a casa come de uma vez. Descongelou, não volta para o freezer.'],
      ['Tire o ar', 'Potes cheios até 1 dedo da borda, saquinhos sem ar e achatados. Ar no pote = gelo e gosto de freezer.'],
      ['Etiquete tudo', 'Nome do prato e data. Use o Kit de Etiquetas do bônus. Nada de pote misterioso.'],
      ['Descongele na geladeira', 'Passe para a geladeira na véspera. Pratos de forno (lasanha, escondidinho) podem ir direto do freezer ao forno.'],
    ].map(([t, d], i) => `<div style="display:flex;gap:3mm;align-items:flex-start"><span style="flex-shrink:0;width:8mm;height:8mm;border-radius:2.4mm;background:${[C.teal, C.laranja, C.petroleo][i % 3]};color:#fff;display:grid;place-items:center;font-weight:900;font-size:11pt">${i + 1}</span><div><h3>${t}</h3><p style="margin-top:.4mm">${md(d)}</p></div></div>`).join('')}
    ${callout('atencao', 'Segurança', 'Nunca descongele carne crua em cima da pia. Na geladeira, no micro-ondas (função descongelar) ou em água fria trocada a cada 30 min.')}`, { n: 4 }));

  // sumário
  const linhas = caps.flatMap((c) => [`<p class="sm-cap" style="color:${CAT[c.id].tx}">${c.titulo}<span>${c.pg}</span></p>`, ...c.recs.map((r) => `<p class="sm"><b>${r.num}</b><span>${esc(r.nome)}</span><i>${r.pg}</i></p>`)]);
  const porPag = Math.ceil(linhas.length / SUMARIO);
  for (let s = 0; s < SUMARIO; s++) {
    const parte = linhas.slice(s * porPag, (s + 1) * porPag);
    pags.push(pagina(`${s === 0 ? `<div><p class="eb">Sumário</p><h1 style="margin-top:1.2mm">As ${total} receitas</h1></div>` : ''}<div class="sumario">${parte.join('')}</div>`, { n: 5 + s }));
  }

  caps.forEach((c, i) => {
    pags.push(aberturaCapitulo(c, c.recs, c.pg, i + 1));
    for (const r of c.recs) pags.push(paginaReceita(r, r.pg));
  });
  n = 4 + SUMARIO + 1 + caps.reduce((s, c) => s + 1 + c.recs.length, 0);

  // índices práticos
  const idx = (titulo, cor, rs) => `<div class="box b-linha"><h3 style="color:${cor}">${titulo} <span class="small">(${rs.length})</span></h3><p class="small" style="margin-top:1mm;line-height:1.55">${rs.map((r) => `${esc(r.nome)} <b style="color:${cor}">${r.pg}</b>`).join(' · ')}</p></div>`;
  pags.push(pagina(`<div><p class="eb">Índice prático</p><h1 style="margin-top:1.2mm">Encontre a receita certa</h1></div>
    ${idx('Prontas em até 30 minutos', C.teal, RECEITAS.filter((r) => r.t <= 30))}
    ${idx('Muito fáceis (ótimas para começar)', C.larEsc, RECEITAS.filter((r) => r.n === 'Muito fácil'))}`, { n: n++ }));
  pags.push(pagina(`<div><p class="eb">Índice prático</p><h1 style="margin-top:1.2mm">Por necessidade</h1></div>
    ${idx('Já são sem lactose', '#3E7530', RECEITAS.filter((r) => !r.ing.some((i) => /leite(?! de coco)|creme de leite|requeijão|muçarela|parmesão|queijo|manteiga|iogurte|ricota/i.test(i[0]))))}
    ${idx('Saem do freezer direto para o forno ou a panela', C.alerta, RECEITAS.filter((r) => /direto|sem descongelar/i.test(r.a)))}`, { n: n++ }));

  pags.push(pagina(`
    <img class="foto" src="${img('chef-destaque.webp')}" style="height:92mm;object-position:center 22%"/>
    <h1>Agora é com você</h1>
    <p class="lead">Comece pela Semana 1 do seu cardápio, faça a lista de compras e separe uma manhã para o primeiro dia de preparo. No fim da tarde, o seu freezer vai estar cheio de comida de verdade.</p>
    ${chefDiz('Um último conselho', 'Não espere a cozinha perfeita nem o fim de semana perfeito. O primeiro dia de preparo é o mais difícil e, a partir do segundo, você vai fazer em metade do tempo.')}`, { n: n++ }));
  return pags;
}

export const CSS_LIVRO = CSS_CAPA + /* css */ `
.sumario{columns:2;column-gap:5mm;font-size:7.1pt;line-height:1.32}
.sumario .sm{display:flex;gap:1.4mm;break-inside:avoid;margin:0 0 .55mm}
.sumario .sm b{min-width:5mm;color:${C.petroleo}80;font-weight:800}
.sumario .sm span{flex:1}
.sumario .sm i{font-style:normal;font-weight:800;color:${C.petroleo}99}
.sumario .sm-cap{display:flex;justify-content:space-between;font-weight:900;font-size:7.4pt;letter-spacing:.12em;text-transform:uppercase;margin:2.2mm 0 1mm;break-after:avoid;border-bottom:.3mm solid currentColor;padding-bottom:.6mm}
.sumario .sm-cap:first-child{margin-top:0}
.c1 .ing{font-size:8.2pt;gap:.8mm}.c1.rc ol.passos{font-size:8.2pt;gap:1.4mm}.c1 .fz>div,.c1 .chefju{font-size:7.7pt}.c1 img.foto{height:38mm!important}
.c2 .ing{font-size:7.6pt;gap:.6mm}.c2.rc ol.passos{font-size:7.7pt;gap:1.1mm}.c2 .fz>div,.c2 .chefju{font-size:7.3pt}.c2.rc h1{font-size:15pt}.c2 img.foto{height:28mm!important}
`;
