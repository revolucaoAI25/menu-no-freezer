// Base visual dos materiais (PDF A5): cores da marca Menu no Freezer, tipografia e componentes.

export const C = {
  petroleo: '#1F3342', petEsc: '#152430', petCl: '#3A5468',
  teal: '#008A76', tealEsc: '#006F5F', tealCl: '#E4F3EE',
  suave: '#B9D9A7', suaveCl: '#F0F7EA',
  laranja: '#F08A3C', larEsc: '#C9621C', larCl: '#FDEEDF',
  creme: '#F7E8D3', cremeCl: '#FBF7F0', cremeEsc: '#EFDDC3',
  alerta: '#C2453B', alertaCl: '#FCE8E6',
  mel: '#F6C453', melCl: '#FFF4D6', melTx: '#7A5200',
};

/** Categorias do livro (cores iguais às do site). tx = tom para texto sobre fundo claro. */
export const CAT = {
  frango: { nome: 'Frango', cor: '#F08A3C', tx: '#B85417', cl: '#FDEEDF' },
  carne: { nome: 'Carne', cor: '#B94A33', tx: '#9A3A26', cl: '#F8E4DE' },
  massas: { nome: 'Massas', cor: '#E0A82E', tx: '#8A6110', cl: '#FCF1D6' },
  marmitas: { nome: 'Marmitas', cor: '#008A76', tx: '#006F5F', cl: '#E4F3EE' },
  sopas: { nome: 'Sopas e caldos', cor: '#6FA35A', tx: '#447A30', cl: '#EDF5E6' },
  acomp: { nome: 'Acompanhamentos', cor: '#4F86B5', tx: '#2F6593', cl: '#E5EEF7' },
  veg: { nome: 'Vegetarianas', cor: '#C45A8A', tx: '#A03C6B', cl: '#F9E6EF' },
  trad: { nome: 'Tradicionais', cor: '#8A5A3B', tx: '#7A4B2E', cl: '#F4E9E0' },
};

export const img = (n) => `../img/${n}`;
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
/** **negrito** e ==grifo== dentro de textos. */
export const md = (s) => String(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/==(.+?)==/g, '<mark>$1</mark>');

export const CSS = /* css */ `
@font-face{font-family:Nunito;src:url(../fontes/nunito.woff2) format('woff2');font-weight:200 1000}
@font-face{font-family:Pincel;src:url(../fontes/kaushan.woff2) format('woff2')}
@page{size:148mm 210mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Nunito;font-weight:500;font-size:9pt;line-height:1.48;color:${C.petroleo}}
b,strong{font-weight:800}
mark{background:linear-gradient(transparent 55%, ${C.mel}aa 55%, ${C.mel}aa 92%, transparent 92%);color:inherit;padding:0 .3mm}
.pg{width:148mm;height:210mm;position:relative;overflow:hidden;break-after:page;background:#fff}
.in{position:absolute;inset:12mm 12mm 15mm;display:flex;flex-direction:column;gap:3.2mm}
.pe{position:absolute;left:12mm;right:12mm;bottom:5.6mm;display:flex;justify-content:space-between;align-items:center;font-size:6.4pt;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${C.petroleo}99}
.pe .n{display:inline-grid;place-items:center;min-width:6mm;height:6mm;padding:0 1.4mm;border-radius:3mm;background:${C.cremeCl};color:${C.teal};font-weight:900;letter-spacing:0}
.pe .m{display:flex;align-items:center;gap:1.6mm}.pe .m img{height:4mm}
h1{font-weight:900;font-size:19pt;line-height:1.08;letter-spacing:-.02em}
h2{font-weight:900;font-size:12.5pt;line-height:1.15;letter-spacing:-.01em}
h3{font-weight:900;font-size:9.6pt;line-height:1.22}
.eb{font-weight:900;font-size:6.8pt;letter-spacing:.2em;text-transform:uppercase;color:${C.larEsc}}
.lead{font-size:9.4pt;line-height:1.55;color:${C.petroleo}dd}
p{color:${C.petroleo}e6}
p+p{margin-top:1.5mm}
.pincel{font-family:Pincel;font-weight:400}
.row{display:flex;gap:3mm}.row>*{flex:1;min-width:0}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:2.6mm}
.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:2.2mm}
.box{border-radius:3.2mm;padding:3mm 3.4mm}
.b-creme{background:${C.cremeCl}}.b-teal{background:${C.tealCl}}.b-suave{background:${C.suaveCl}}.b-lar{background:${C.larCl}}.b-mel{background:${C.melCl}}.b-alerta{background:${C.alertaCl}}
.b-escuro{background:linear-gradient(135deg,${C.petroleo},${C.petEsc});color:#fff}.b-escuro p,.b-escuro li{color:#ffffffde}
.b-tealf{background:linear-gradient(135deg,${C.teal},${C.tealEsc});color:#fff}.b-tealf p,.b-tealf li{color:#ffffffe6}
.b-linha{border:.35mm solid ${C.cremeEsc};background:#fff}
.sombra{box-shadow:0 .8mm 2.6mm rgba(31,51,66,.08)}
.call{display:flex;gap:2.6mm;align-items:flex-start;border-radius:3.2mm;padding:2.7mm 3.1mm;font-size:8.2pt;line-height:1.45}
.call .ic{flex-shrink:0;width:6mm;height:6mm;border-radius:2mm;display:grid;place-items:center;font-weight:900;font-size:8pt}
.call .tt{font-weight:900;font-size:6.6pt;letter-spacing:.14em;text-transform:uppercase;display:block;margin-bottom:.4mm}
.c-dica{background:${C.tealCl}}.c-dica .ic{background:${C.teal};color:#fff}.c-dica .tt{color:${C.tealEsc}}
.c-atencao{background:${C.alertaCl}}.c-atencao .ic{background:${C.alerta};color:#fff}.c-atencao .tt{color:${C.alerta}}
.c-segredo{background:${C.melCl}}.c-segredo .ic{background:${C.mel};color:${C.petroleo}}.c-segredo .tt{color:${C.melTx}}
.c-ok{background:${C.suaveCl}}.c-ok .ic{background:#4E8A3A;color:#fff}.c-ok .tt{color:#3E7530}
ul.ck{list-style:none;display:flex;flex-direction:column;gap:1.2mm}
ul.ck li{display:flex;gap:2mm;align-items:flex-start;line-height:1.4}
ul.ck li::before{content:'';flex-shrink:0;width:3.1mm;height:3.1mm;margin-top:.45mm;border-radius:.9mm;border:.35mm solid ${C.teal};background:#fff}
ul.ok{list-style:none;display:flex;flex-direction:column;gap:1.15mm}
ul.ok li{display:flex;gap:2mm;align-items:flex-start;line-height:1.42}
ul.ok li::before{content:'✓';flex-shrink:0;display:grid;place-items:center;width:3.7mm;height:3.7mm;margin-top:.25mm;border-radius:50%;background:${C.tealCl};color:${C.teal};font-weight:900;font-size:6.3pt}
ul.pt{list-style:none;display:flex;flex-direction:column;gap:1mm}
ul.pt li{display:flex;gap:1.8mm;align-items:flex-start;line-height:1.38}
ul.pt li::before{content:'';flex-shrink:0;width:1.6mm;height:1.6mm;margin-top:1.5mm;border-radius:50%;background:var(--ac,${C.laranja})}
ol.passos{list-style:none;counter-reset:p;display:flex;flex-direction:column;gap:1.9mm}
ol.passos li{counter-increment:p;display:flex;gap:2.4mm;align-items:flex-start;line-height:1.42}
ol.passos li::before{content:counter(p);flex-shrink:0;display:grid;place-items:center;width:5mm;height:5mm;border-radius:50%;background:var(--ac,${C.teal});color:#fff;font-weight:900;font-size:7.2pt;margin-top:-.1mm}
table.t{width:100%;border-collapse:separate;border-spacing:0;font-size:7.7pt;border-radius:2.6mm;overflow:hidden;border:.3mm solid ${C.cremeEsc}}
table.t th{background:${C.petroleo};color:#fff;font-weight:900;font-size:6.5pt;letter-spacing:.08em;text-transform:uppercase;text-align:left;padding:1.7mm 2.2mm}
table.t td{padding:1.5mm 2.2mm;border-top:.3mm solid ${C.cremeEsc};vertical-align:top;line-height:1.35}
table.t tr:nth-child(even) td{background:${C.cremeCl}}
table.t td.num,table.t th.num{text-align:right;white-space:nowrap}
.chip{display:inline-flex;align-items:center;gap:1mm;padding:.7mm 2.3mm;border-radius:10mm;font-weight:900;font-size:6.6pt;letter-spacing:.03em;white-space:nowrap}
.k-teal{background:${C.tealCl};color:${C.tealEsc}}.k-lar{background:${C.larCl};color:${C.larEsc}}.k-mel{background:${C.melCl};color:${C.melTx}}.k-suave{background:${C.suaveCl};color:#3E7530}.k-escuro{background:${C.petroleo};color:#fff}.k-branco{background:#fff;color:${C.petroleo}}
.foto{width:100%;border-radius:3.2mm;object-fit:cover;display:block}
.num-g{font-weight:900;color:${C.teal};line-height:1}
.sep{height:.35mm;background:${C.cremeEsc};border-radius:1mm}
.small{font-size:7.2pt;color:${C.petroleo}b0}
.quote{position:relative;padding:3.4mm 4mm 3.4mm 9mm;border-radius:3.4mm;background:linear-gradient(140deg,#fff,${C.cremeCl});box-shadow:0 .8mm 2.4mm rgba(31,51,66,.08);font-size:9pt;line-height:1.5}
.quote::before{content:'“';position:absolute;left:2.4mm;top:-1.8mm;font-weight:900;font-size:28pt;color:${C.laranja}}
.stat{border-radius:3.2mm;padding:2.8mm 3mm;background:#fff;box-shadow:0 .8mm 2.4mm rgba(31,51,66,.08)}
.stat .v{font-weight:900;font-size:15pt;line-height:1.05;color:${C.teal}}
.stat .k{font-weight:800;font-size:6.6pt;letter-spacing:.1em;text-transform:uppercase;color:${C.petroleo}99;margin-top:.6mm}
/* receita */
.rc .in{gap:2.5mm}
.rc-top{display:flex;align-items:flex-start;justify-content:space-between;gap:3mm}
.rc-num{flex-shrink:0;display:grid;place-items:center;width:10mm;height:10mm;border-radius:3mm;background:var(--ac);color:#fff;font-weight:900;font-size:10.5pt}
.rc h1{font-size:17pt}
.rc .orig{font-weight:800;font-size:7pt;color:var(--tx)}
.rc-info{display:flex;flex-wrap:wrap;gap:1.4mm}
.rc-info .chip{background:var(--cl);color:var(--tx);font-size:7.2pt;padding:.9mm 2.6mm}
.rc-cols{display:grid;grid-template-columns:43% 1fr;gap:4mm;align-items:start}
.rc-tit{display:flex;align-items:center;gap:1.6mm;font-weight:900;font-size:6.8pt;letter-spacing:.16em;text-transform:uppercase;color:var(--tx);margin-bottom:1.6mm}
.rc-tit::after{content:'';flex:1;height:.3mm;background:color-mix(in srgb,var(--ac) 35%,transparent)}
.ing{list-style:none;display:flex;flex-direction:column;gap:1.1mm;font-size:8.9pt}
.ing li{display:flex;gap:1.6mm;line-height:1.35}
.ing li::before{content:'';flex-shrink:0;width:1.6mm;height:1.6mm;margin-top:1.6mm;border-radius:50%;background:var(--ac)}
.ing li.gr{font-weight:900;font-size:6.6pt;letter-spacing:.1em;text-transform:uppercase;color:var(--tx);margin-top:.8mm}
.ing li.gr::before{display:none}
.rc ol.passos{font-size:8.9pt;gap:2mm}
.rc ol.passos li::before{width:5mm;height:5mm;font-size:7.2pt}
.fz{display:grid;grid-template-columns:1fr 1fr;gap:2.2mm}
.fz>div{border-radius:2.8mm;padding:2.6mm 3mm;font-size:8.2pt;line-height:1.42}
.fz .tt{display:flex;align-items:center;gap:1.4mm;font-weight:900;font-size:6.5pt;letter-spacing:.13em;text-transform:uppercase;margin-bottom:.6mm}
.fz .a{background:${C.tealCl}}.fz .a .tt{color:${C.tealEsc}}
.fz .b{background:${C.larCl}}.fz .b .tt{color:${C.larEsc}}
.chefju{display:flex;gap:2.4mm;align-items:flex-start;border-radius:3mm;padding:2.4mm 2.8mm;background:${C.melCl};font-size:8.3pt;line-height:1.42}
.chefju img{width:8mm;height:8mm;border-radius:50%;object-fit:cover;flex-shrink:0;border:.4mm solid #fff}
.chefju .tt{font-family:Pincel;font-size:9pt;color:${C.melTx};display:block;line-height:1.1;margin-bottom:.4mm}
.trocas{font-size:7.8pt;line-height:1.4;color:${C.petroleo}cc;border-top:.3mm dashed ${C.cremeEsc};padding-top:1.8mm}
.trocas b{color:${C.petroleo}}
.icn{width:3.2mm;height:3.2mm;display:inline-block;vertical-align:-.5mm}
`;

/** Ícones simples em SVG (traço). */
const P = {
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pessoas: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2c2.8.2 5 2.6 5 5.8"/>',
  floco: '<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5"/>',
  chama: '<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.3 1.2-3.6 2.4-4.8C10.6 7 11.6 5.4 12 3z"/>',
  nivel: '<path d="M5 20V14M10 20V10M15 20V6M20 20V3"/>',
  pote: '<rect x="4" y="9" width="16" height="11" rx="2.5"/><path d="M3 9h18M8 6h8"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  livro: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
  calendario: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  carrinho: '<path d="M3 4h2.5l2.2 11h10.8l2-8H6.6"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>',
  etiqueta: '<path d="M3 12.2V4.5A1.5 1.5 0 0 1 4.5 3h7.7l8.8 8.8-9.2 9.2z"/><circle cx="8" cy="8" r="1.5"/>',
  folha: '<path d="M5 19c0-9 5.5-14 15-15-1 9.5-6 15-15 15z"/><path d="M5 19l8-8"/>',
  troca: '<path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/>',
  estrela: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  lista: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
};
export const icone = (n, cor = 'currentColor') => `<svg class="icn" viewBox="0 0 24 24" fill="none" stroke="${cor}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;

export const callout = (tipo, titulo, texto) => {
  const ic = { dica: 'i', atencao: '!', segredo: '★', ok: '✓' }[tipo];
  return `<div class="call c-${tipo}"><span class="ic">${ic}</span><div><span class="tt">${titulo}</span>${md(texto)}</div></div>`;
};
export const lista = (itens, cls = 'ok') => `<ul class="${cls}">${itens.map((t) => `<li><span>${md(t)}</span></li>`).join('')}</ul>`;
export const passos = (itens) => `<ol class="passos">${itens.map((t) => `<li><span>${md(t)}</span></li>`).join('')}</ol>`;
export const tabela = (cab, linhas, num = [], estilo = '') =>
  `<table class="t" style="${estilo}"><tr>${cab.map((c, i) => `<th class="${num.includes(i) ? 'num' : ''}">${c}</th>`).join('')}</tr>${linhas
    .map((l) => `<tr>${l.map((c, i) => `<td class="${num.includes(i) ? 'num' : ''}">${md(c)}</td>`).join('')}</tr>`)
    .join('')}</table>`;
export const cabeca = (eb, titulo, lead = '') => `<div><p class="eb">${eb}</p><h1 style="margin-top:1.3mm">${md(titulo)}</h1>${lead ? `<p class="lead" style="margin-top:2.2mm">${md(lead)}</p>` : ''}</div>`;
export const chefDiz = (titulo, texto) => `<div class="chefju"><img src="${img('chef-retrato.webp')}"/><div><span class="tt">${titulo}</span>${md(texto)}</div></div>`;

/** Faixa decorativa no rodapé (ondas nas cores da marca). */
export const ondas = (h = 4.4) => `<svg style="position:absolute;left:0;bottom:0;width:148mm;height:${h}mm;display:block" viewBox="0 0 600 40" preserveAspectRatio="none"><path d="M0 20 C120 6 220 32 330 18 S520 4 600 16 V40 H0Z" fill="${C.suave}"/><path d="M0 28 C150 16 260 40 380 26 S540 20 600 26 V40 H0Z" fill="${C.laranja}"/><path d="M0 34 C180 28 360 42 600 33 V40 H0Z" fill="${C.teal}"/></svg>`;

/** Página padrão. */
export const pagina = (conteudo, { n, marca = 'Menu no Freezer', fundo = '#fff', semRodape = false, cls = '', estilo = '' } = {}) =>
  `<section class="pg ${cls}" style="background:${fundo};${estilo}"><div class="in">${md(conteudo)}</div>${
    semRodape ? '' : `<div class="pe"><span class="m"><img src="${img('logo-icone.png')}"/>${marca}</span><span class="n">${n ?? ''}</span></div>${ondas()}`
  }</section>`;
