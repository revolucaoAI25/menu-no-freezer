// Livros extras (order bumps): Snacks e Lanches, Sobremesas Express e Refeições Proteicas Express.
// Reaproveitam a página de receita e a abertura de capítulo do livro principal.
import { C, CAT, callout, chefDiz, esc, icone, img, lista, md, pagina } from './base.mjs';
import { aberturaCapitulo, capaLivro, paginaReceita } from './livro.mjs';
import { ASSADOS, FESTA } from './extras/snacks1.mjs';
import { LANCHEIRA, PAES } from './extras/snacks2.mjs';
import { DOCES, LEVES } from './extras/snacks3.mjs';
import { GELADOS, POTE } from './extras/sobremesas1.mjs';
import { BOLOS, DOCINHOS } from './extras/sobremesas2.mjs';
import { CARNES, FRANGO } from './extras/proteicas1.mjs';
import { MARMITAS, PEIXES, VEGETAL } from './extras/proteicas2.mjs';

// categorias dos extras (cor de destaque, tom de texto, fundo claro)
Object.assign(CAT, {
  'sn-forno': { nome: 'Salgados assados', cor: '#E0A82E', tx: '#8A6110', cl: '#FCF1D6' },
  'sn-festa': { nome: 'Salgadinhos de festa', cor: '#F08A3C', tx: '#B85417', cl: '#FDEEDF' },
  'sn-paes': { nome: 'Pães e sanduíches', cor: '#8A5A3B', tx: '#7A4B2E', cl: '#F4E9E0' },
  'sn-lanch': { nome: 'Lancheira', cor: '#4F86B5', tx: '#2F6593', cl: '#E5EEF7' },
  'sn-doce': { nome: 'Lanches doces', cor: '#C45A8A', tx: '#A03C6B', cl: '#F9E6EF' },
  'sn-leves': { nome: 'Lanches leves', cor: '#6FA35A', tx: '#447A30', cl: '#EDF5E6' },
  'sb-pote': { nome: 'Sobremesas de pote', cor: '#C45A8A', tx: '#A03C6B', cl: '#F9E6EF' },
  'sb-gelado': { nome: 'Sorvetes e picolés', cor: '#4F86B5', tx: '#2F6593', cl: '#E5EEF7' },
  'sb-bolo': { nome: 'Bolos, brownies e tortas', cor: '#8A5A3B', tx: '#7A4B2E', cl: '#F4E9E0' },
  'sb-doce': { nome: 'Docinhos e biscoitos', cor: '#E0A82E', tx: '#8A6110', cl: '#FCF1D6' },
  'pr-frango': { nome: 'Frango', cor: '#F08A3C', tx: '#B85417', cl: '#FDEEDF' },
  'pr-carne': { nome: 'Carnes', cor: '#B94A33', tx: '#9A3A26', cl: '#F8E4DE' },
  'pr-peixe': { nome: 'Peixes e ovos', cor: '#4F86B5', tx: '#2F6593', cl: '#E5EEF7' },
  'pr-marm': { nome: 'Marmitas proteicas', cor: '#008A76', tx: '#006F5F', cl: '#E4F3EE' },
  'pr-veg': { nome: 'Proteína vegetal', cor: '#6FA35A', tx: '#447A30', cl: '#EDF5E6' },
});

const LIVROS = {
  snacks: {
    titulo: 'Snacks e Lanches<br>de [Freezer]', curto: 'Snacks e Lanches de Freezer', faixa: 'Extra · Snacks e lanches', kicker: 'lanche pronto a qualquer hora', cor: '#E0A82E',
    sub: 'Salgados, pães, lanches da lancheira e doces de café da tarde que vão do freezer ao forno ou à air fryer em minutos.',
    foto: 'cap/x-sn-capa.jpg', selo: 'LANCHES',
    itens: [['chama', 'Do freezer à air fryer'], ['etiqueta', 'Congela cru ou assado'], ['pessoas', 'Lancheira das crianças']],
    intro: 'Lanche é o que mais pesa no mercado e no tempo: o pão de queijo da manhã, o salgado da tarde, a lancheira das crianças. Neste livro estão 100 lanches que eu faço em quantidade, congelo e asso aos poucos. A maioria vai **direto do freezer para o forno ou a air fryer**, sem descongelar.',
    caps: [
      { id: 'sn-forno', titulo: 'Salgados assados', foto: 'x-sn-forno.jpg', intro: 'Esfihas, empadas, enroladinhos e pão de queijo: assados no forno e prontos para a air fryer.', recs: ASSADOS },
      { id: 'sn-festa', titulo: 'Salgadinhos de festa', foto: 'x-sn-festa.jpg', intro: 'Coxinha, risoles, kibe e pastel: congelados crus e empanados, fritos ou assados na hora.', recs: FESTA },
      { id: 'sn-paes', titulo: 'Pães e sanduíches', foto: 'x-sn-paes.jpg', intro: 'Pães caseiros fatiados, sanduíches montados e burritos que esquentam em 2 minutos.', recs: PAES },
      { id: 'sn-lanch', titulo: 'Lancheira', foto: 'x-sn-lanch.jpg', intro: 'Do tamanho certo para a mochila: sai congelado de manhã e está no ponto na hora do recreio.', recs: LANCHEIRA },
      { id: 'sn-doce', titulo: 'Lanches doces', foto: 'x-sn-doce.jpg', intro: 'Bolos fatiados, muffins, panquecas e cookies de massa congelada para o café da tarde.', recs: DOCES },
      { id: 'sn-leves', titulo: 'Lanches leves', foto: 'x-sn-leves.jpg', intro: 'Bolinhas de energia, panquecas de aveia, vitaminas prontas e petiscos com mais fibra.', recs: LEVES },
    ],
    regras: [
      ['Congele espalhado primeiro', 'Salgados e bolinhas vão para o freezer **numa assadeira, sem encostar**, por 2 horas. Depois, todos juntos num saco. Assim não grudam.'],
      ['Cru ou assado?', 'Cada receita diz o melhor jeito. Massas com fermento biológico e empanados congelam melhor **crus**; bolos e pães, **assados e frios**.'],
      ['Não descongele para assar', 'Pão de queijo, coxinha, pastel e empanados vão **direto do freezer** para o forno, a air fryer ou o óleo. Descongelados, murcham e encharcam.'],
      ['Fatie antes de congelar', 'Bolos e pães fatiados descongelam em minutos e você tira só o que vai comer.'],
    ],
  },
  sobremesas: {
    titulo: 'Sobremesas<br>[Express]', curto: 'Sobremesas Express', faixa: 'Extra · Sobremesas', kicker: 'doce pronto no freezer', cor: '#C45A8A',
    sub: 'Mousses, sorvetes sem máquina, bolos, brownies e docinhos de festa que você faz num dia e serve o mês inteiro.',
    foto: 'cap/x-sb-capa.jpg', selo: 'SOBREMESAS',
    itens: [['relogio', 'A maioria em até 30 min'], ['floco', 'Sorvete sem máquina'], ['estrela', 'Docinhos de festa']],
    intro: 'Sobremesa boa não precisa de dia especial. Estas 60 receitas são rápidas, usam ingredientes de mercado comum e **congelam em porções**: um potinho de mousse, uma fatia de bolo, um brigadeiro. Tirou do freezer, a sobremesa está pronta.',
    caps: [
      { id: 'sb-pote', titulo: 'Sobremesas de pote', foto: 'x-sb-pote.jpg', intro: 'Mousses, cremes e tortas no pote: porção certa, congela tampada e descongela na geladeira.', recs: POTE },
      { id: 'sb-gelado', titulo: 'Sorvetes e picolés', foto: 'x-sb-gelado.jpg', intro: 'Sorvete cremoso sem máquina, picolés de fruta e geladinhos que não viram gelo.', recs: GELADOS },
      { id: 'sb-bolo', titulo: 'Bolos, brownies e tortas', foto: 'x-sb-bolo.jpg', intro: 'Bolos e brownies em pedaços, petit gâteau que vai do freezer ao forno e tortas da confeitaria.', recs: BOLOS },
      { id: 'sb-doce', titulo: 'Docinhos e biscoitos', foto: 'x-sb-doce.jpg', intro: 'Brigadeiro, beijinho e companhia: faça na semana e tire do freezer na véspera da festa.', recs: DOCINHOS },
    ],
    regras: [
      ['Porções individuais', 'Potinhos de 100 a 150 ml e fatias embrulhadas uma a uma. Você descongela só o que vai comer.'],
      ['Filme encostado', 'Em sorvetes e cremes, coloque o filme **encostado na superfície** antes da tampa. Evita cristais de gelo.'],
      ['Descongele na geladeira', 'Mousses, pavês e tortas de pote: 2 a 4 horas na geladeira. Bolos e brownies: 1 hora fora ou 20 segundos no micro-ondas.'],
      ['Frutas frescas na hora', 'Banana, morango fatiado e folhas de hortelã entram na hora de servir. No freezer, escurecem e soltam água.'],
    ],
  },
  proteicas: {
    titulo: 'Refeições<br>Proteicas [Express]', curto: 'Refeições Proteicas Express', faixa: 'Extra · Refeições proteicas', kicker: 'mais proteína, menos tempo', cor: C.teal,
    sub: 'Refeições com 20 a 45 g de proteína por porção, prontas para congelar: frango, carnes magras, peixes, ovos, marmitas e opções vegetarianas.',
    foto: 'cap/x-pr-capa.jpg', selo: 'PROTEICAS',
    itens: [['nivel', 'Proteína por porção'], ['pote', '12 marmitas completas'], ['folha', 'Opções sem carne']],
    intro: 'Para quem treina, quer emagrecer com saciedade ou só quer comer melhor sem passar a semana na cozinha. Cada uma das 60 receitas mostra **quantos gramas de proteína tem cada porção**, calculados a partir dos ingredientes. Faça 2 ou 3 no fim de semana e a sua semana está resolvida.',
    caps: [
      { id: 'pr-frango', titulo: 'Frango', foto: 'x-pr-frango.jpg', intro: 'Peito, sobrecoxa sem pele e frango moído em versões grelhadas, cremosas e empanadas no forno.', recs: FRANGO },
      { id: 'pr-carne', titulo: 'Carnes magras', foto: 'cap-carne.jpg', intro: 'Patinho, alcatra, lagarto, músculo e lombo: cortes magros, macios e com muita proteína.', recs: CARNES },
      { id: 'pr-peixe', titulo: 'Peixes e ovos', foto: 'x-pr-peixe.jpg', intro: 'Tilápia, salmão, atum e ovos: leves, rápidos e cheios de proteína.', recs: PEIXES },
      { id: 'pr-marm', titulo: 'Marmitas proteicas', foto: 'cap-marmitas.jpg', intro: 'Proteína, carboidrato e legumes na mesma marmita, com a proteína já calculada.', recs: MARMITAS },
      { id: 'pr-veg', titulo: 'Proteína vegetal', foto: 'cap-veg.jpg', intro: 'Lentilha, soja, tofu, ovos e queijos: refeições sem carne que sustentam.', recs: VEGETAL },
    ],
    regras: [
      ['Proteína por porção', 'O selo colorido de cada receita mostra os gramas de proteína **por porção**. É uma estimativa feita com tabelas de composição de alimentos (TACO e USDA): varia um pouco com a marca e o corte.'],
      ['Quanto comer?', 'Uma referência comum para adultos ativos é **25 a 40 g de proteína por refeição**. Quem tem orientação de nutricionista deve seguir a dele.'],
      ['Não cozinhe demais', 'Carne magra e peito de frango ressecam ao reaquecer. Tire do fogo no ponto exato e reaqueça tampado, com 1 ou 2 colheres de água.'],
      ['Porcione pesando', 'Uma balança de cozinha faz as porções saírem iguais e a proteína bater com o que está escrito.'],
    ],
  },
};

export const EXTRAS = Object.keys(LIVROS);

export function livroExtra(chave) {
  const L = LIVROS[chave];
  const caps = L.caps.map((c) => ({ ...c }));
  let num = 0;
  for (const c of caps) c.recs = c.recs.map((r) => ({ ...r, cat: c.id, num: ++num, ing: r.ing.map((t) => [t]) }));
  const todas = caps.flatMap((c) => c.recs);
  const total = todas.length;
  const pags = [];

  // páginas: capa(1) boas-vindas(2) como usar(3) sumário(4..) capítulos
  const SUM = Math.ceil((total + caps.length) / 58);
  let n = 4 + SUM;
  for (const c of caps) {
    c.pg = n++;
    for (const r of c.recs) r.pg = n++;
  }

  pags.push(capaLivro({ titulo: L.titulo, sub: L.sub, foto: L.foto, faixa: L.faixa, selo: [String(total), L.selo], kicker: L.kicker, cor: L.cor, itens: L.itens }));

  pags.push(pagina(`
    <img class="foto" src="${img('chef-livro.webp')}" style="height:70mm;object-position:center 28%"/>
    <div><p class="eb">Boas-vindas</p><h1 style="margin-top:1.2mm">${L.curto}</h1></div>
    <p class="lead">${md(L.intro)}</p>
    <div class="g3">${caps.map((c) => `<div class="box b-creme" style="padding:2.2mm 2.6mm"><p style="font-weight:900;font-size:13pt;color:${CAT[c.id].tx};line-height:1">${c.recs.length}</p><p class="small" style="margin-top:.6mm;font-weight:800">${c.titulo}</p></div>`).join('')}</div>
    <p class="pincel" style="font-size:15pt;color:${C.larEsc};margin-top:1mm">Com carinho, Ju</p>`, { n: 2 }));

  pags.push(pagina(`
    <div><p class="eb">Antes de começar</p><h1 style="margin-top:1.2mm">Como usar este livro</h1></div>
    <div class="g2">
      <div class="box b-creme"><h3>${icone('relogio', C.teal)} Tempo</h3><p class="small" style="margin-top:.8mm">Tempo total, do preparo ao forno. Não conta descanso de massa nem o tempo de congelar.</p></div>
      <div class="box b-creme"><h3>${icone('pessoas', C.teal)} Rendimento</h3><p class="small" style="margin-top:.8mm">Em unidades ou porções, como está na receita.</p></div>
      <div class="box b-creme"><h3>${icone('floco', C.teal)} No freezer</h3><p class="small" style="margin-top:.8mm">Quanto tempo mantém sabor e textura a −18 °C.</p></div>
      <div class="box b-creme"><h3>${icone('nivel', C.teal)} Nível</h3><p class="small" style="margin-top:.8mm">Muito fácil, Fácil ou Médio.</p></div>
    </div>
    <h2>As regras deste livro</h2>
    ${L.regras.map(([t, d], i) => `<div style="display:flex;gap:3mm;align-items:flex-start"><span style="flex-shrink:0;width:7mm;height:7mm;border-radius:2.2mm;background:${[C.teal, C.laranja, C.petroleo, L.cor][i % 4]};color:#fff;display:grid;place-items:center;font-weight:900;font-size:10pt">${i + 1}</span><div><h3>${t}</h3><p style="margin-top:.4mm">${md(d)}</p></div></div>`).join('')}
    ${callout('dica', 'Medidas', '**1 xícara** = 240 ml (farinha de trigo: 120 g) · **1 colher (sopa)** = 15 ml · **1 lata de leite condensado** = 395 g · **1 caixinha de creme de leite** = 200 g.')}`, { n: 3 }));

  const linhas = caps.flatMap((c) => [`<p class="sm-cap" style="color:${CAT[c.id].tx}">${c.titulo}<span>${c.pg}</span></p>`, ...c.recs.map((r) => `<p class="sm"><b>${r.num}</b><span>${esc(r.nome)}</span><i>${r.pg}</i></p>`)]);
  const porPag = Math.ceil(linhas.length / SUM);
  for (let s = 0; s < SUM; s++) {
    pags.push(pagina(`${s === 0 ? `<div><p class="eb">Sumário</p><h1 style="margin-top:1.2mm">As ${total} receitas</h1></div>` : ''}<div class="sumario">${linhas.slice(s * porPag, (s + 1) * porPag).join('')}</div>`, { n: 4 + s }));
  }

  caps.forEach((c, i) => {
    pags.push(aberturaCapitulo(c, c.recs, c.pg, i + 1));
    for (const r of c.recs) pags.push(paginaReceita(r, r.pg));
  });

  const rapidas = todas.filter((r) => r.t <= 30);
  pags.push(pagina(`
    <div><p class="eb">Índice prático</p><h1 style="margin-top:1.2mm">Prontas em até 30 minutos</h1></div>
    <div class="box b-linha"><p class="small" style="line-height:1.6">${rapidas.map((r) => `${esc(r.nome)} <b style="color:${C.teal}">${r.pg}</b>`).join(' · ')}</p></div>
    ${chefDiz('Um último conselho', 'Escolha 3 receitas, faça num sábado e veja como a semana fica mais leve. Na próxima, escolha outras 3.')}`, { n: n++ }));
  return pags;
}

export function validarExtras() {
  const erros = [];
  const ids = new Set();
  for (const k of EXTRAS) {
    for (const c of LIVROS[k].caps) {
      for (const r of c.recs) {
        if (ids.has(r.id)) erros.push(`extra: id repetido ${r.id}`);
        ids.add(r.id);
        for (const campo of ['nome', 'o', 'rend', 't', 'n', 'fz', 'd', 'ing', 'prep', 'c', 'a']) if (r[campo] == null) erros.push(`${r.id}: falta ${campo}`);
        if (k === 'proteicas' && !r.prot) erros.push(`${r.id}: falta prot`);
      }
    }
  }
  return erros;
}
