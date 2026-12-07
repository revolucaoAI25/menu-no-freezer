// Os 5 cardápios de 30 dias e as listas de compras (calculadas a partir das receitas).
//
// Modelo da semana: 4 pratos de almoço (A–D) + 3 de jantar (E–G). Cada receita rende 8 porções = 2 refeições
// para 4 pessoas, então cada prato aparece 2 vezes na semana (14 refeições). O prato D fecha um jantar.
// Acompanhamentos (arroz, feijão, purê…) são feitos no mesmo dia de preparo.
// Prático para 1 ou 2 pessoas: tudo pela metade (fator 0,5).
import { C, CAT, cabeca, callout, chefDiz, esc, icone, img, lista, md, pagina, tabela } from './base.mjs';
import { ING, SECOES } from './ingredientes.mjs';
import { capaLivro } from './livro.mjs';
import { partes, porId } from './receitas/index.mjs';

export const PLANOS = {
  economica: {
    nome: 'Família Econômica', fator: 1, pessoas: '4 pessoas', capa: 'cap/cap-frango.jpg',
    resumo: 'Pratos que rendem muito, com ingredientes baratos que se repetem de forma inteligente na lista de compras: nada sobra, nada estraga.',
    foco: ['Ingredientes que rendem', 'Aproveitamento total', 'Porções família'],
    semanas: [
      { al: ['frango-desfiado-molho', 'escondidinho-mandioca-carne', 'almondegas-sugo', 'sobrecoxa-assada'], ja: ['caldo-feijao', 'omelete-forno', 'canja'], ac: ['arroz-branco', 'feijao-carioca'] },
      { al: ['frango-ensopado', 'carne-moida-abobrinha', 'strogonoff-frango', 'macarrao-forno'], ja: ['caldo-verde', 'sopa-macarrao-frango', 'torta-frango-liquidificador'], ac: ['arroz-branco', 'feijao-carioca', 'couve-refogada'] },
      { al: ['picadinho', 'frango-creme-milho', 'bolo-carne', 'galinhada'], ja: ['sopa-lentilha', 'panqueca-carne', 'sopa-legumes-carne'], ac: ['arroz-branco', 'feijao-carioca', 'legumes-branqueados'] },
      { al: ['frango-pizzaiolo', 'carne-louca', 'fricasse-frango', 'baiao-dois'], ja: ['caldo-mandioca-carne', 'torta-legumes', 'sopa-ervilha'], ac: ['arroz-branco', 'feijao-carioca', 'pure-batata'] },
    ],
  },
  corrida: {
    nome: 'Família com Rotina Corrida', fator: 1, pessoas: '4 pessoas', capa: 'cap/cap-marmitas.jpg',
    resumo: 'Refeições completas que saem do freezer direto para a mesa: preparo concentrado em um dia e marmitas prontas para a semana toda.',
    foco: ['Preparo concentrado', 'Marmitas completas', 'Do freezer para a mesa'],
    semanas: [
      { al: ['frango-cremoso-brocolis', 'carne-panela', 'escondidinho-frango', 'strogonoff-carne'], ja: ['sopa-abobora-gengibre', 'panqueca-frango', 'caldo-mandioca-carne'], ac: ['arroz-branco', 'feijao-carioca', 'legumes-branqueados'] },
      { al: ['lasanha-frango', 'mm-frango-pure-vagem', 'mm-picadinho-pf', 'mm-arroz-forno'], ja: ['omelete-forno', 'sopa-legumes-carne', 'torta-frango-liquidificador'], ac: ['arroz-branco'] },
      { al: ['mm-almondegas-pure', 'mm-strogonoff-fit', 'macarrao-forno', 'mm-carne-panela-mandioca'], ja: ['canja', 'panqueca-carne', 'creme-couve-flor-frango'], ac: ['legumes-branqueados'] },
      { al: ['mm-bife-acebolado-pf', 'lasanha-presunto-queijo', 'mm-fajita', 'mm-jardineira'], ja: ['caldo-milho-frango', 'sopa-macarrao-frango', 'torta-atum'], ac: ['arroz-branco'] },
    ],
  },
  pratico: {
    nome: 'Prático para 1 ou 2 Pessoas', fator: 0.5, pessoas: '2 pessoas', capa: 'cap/cap-massas.jpg',
    resumo: 'Porções pequenas e receitas que não sobram na geladeira: você cozinha pouco, congela certo e come bem todos os dias, sem desperdício.',
    foco: ['Meia receita', 'Zero desperdício', 'Variedade sem sobra'],
    semanas: [
      { al: ['frango-xadrez', 'mm-escondidinho-batata-doce', 'risoto-frango', 'carne-moida-abobrinha'], ja: ['sopa-lentilha', 'panqueca-frango', 'sopa-abobora-gengibre'], ac: ['arroz-branco'] },
      { al: ['nhoque-sugo', 'strogonoff-frango', 'quibe-forno', 'lasanha-berinjela'], ja: ['canja', 'omelete-forno', 'sopa-macarrao-frango'], ac: ['arroz-branco', 'legumes-branqueados'] },
      { al: ['frango-teriyaki', 'mm-bowl-mexicano', 'yakisoba', 'frango-pesto'], ja: ['minestrone', 'hamburguer-grao-bico', 'sopa-tomate'], ac: ['arroz-branco'] },
      { al: ['frango-curry', 'mm-arroz-chaufa', 'kafta', 'penne-frango-requeijao'], ja: ['harira', 'torta-legumes', 'caldo-verde'], ac: ['arroz-branco', 'legumes-assados'] },
    ],
  },
  equilibrado: {
    nome: 'Alimentação Equilibrada', fator: 1, pessoas: '4 pessoas', capa: 'rec/mm-frango-legumes-integral.jpg',
    resumo: 'Pratos leves e nutritivos, com proteína, legumes e menos gordura, montados para você comer bem sem depender de força de vontade.',
    foco: ['Mais proteína e legumes', 'Menos fritura', 'Marmitas montadas'],
    semanas: [
      { al: ['mm-frango-legumes-integral', 'carne-moida-abobrinha', 'frango-curry', 'almondegas-frango'], ja: ['sopa-abobora-gengibre', 'omelete-forno', 'sopa-lentilha'], ac: ['arroz-integral', 'legumes-branqueados'] },
      { al: ['mm-escondidinho-batata-doce', 'patinho-desfiado-legumes', 'lasanha-abobrinha', 'frango-shoyu-legumes'], ja: ['creme-couve-flor-frango', 'burrito-carne', 'minestrone'], ac: ['arroz-integral'] },
      { al: ['mm-bowl-grao-bico', 'frango-tandoori', 'mm-strogonoff-fit', 'kafta'], ja: ['sopa-tomate', 'abobrinha-recheada', 'caldo-milho-frango'], ac: ['arroz-integral', 'legumes-assados'] },
      { al: ['mm-frango-batata-doce-couve', 'frango-marroquino', 'mm-tilapia-molho', 'mm-carne-moida-pure-abobora'], ja: ['sopa-macarrao-frango', 'hamburguer-grao-bico', 'harira'], ac: ['arroz-integral', 'legumes-branqueados'] },
    ],
  },
  caseira: {
    nome: 'Comida Caseira Tradicional', fator: 1, pessoas: '4 pessoas', capa: 'cap/cap-trad.jpg',
    resumo: 'O sabor de comida de casa, de panela, com as receitas que todo mundo gosta, preparadas de um jeito que congela e continua gostoso.',
    foco: ['Sabor de comida de vó', 'Receitas que todos aprovam', 'Feijão e arroz no ponto'],
    semanas: [
      { al: ['carne-panela', 'galinhada', 'escondidinho-carne-seca', 'frango-ensopado'], ja: ['caldo-feijao', 'sopa-legumes-carne', 'panqueca-frango'], ac: ['arroz-branco', 'feijao-carioca', 'legumes-branqueados'] },
      { al: ['feijao-tropeiro', 'bife-role', 'lasanha-bolonhesa', 'frango-quiabo'], ja: ['caldo-verde', 'torta-frango-liquidificador', 'caldo-mandioca-carne'], ac: ['arroz-branco', 'couve-refogada', 'pure-batata'] },
      { al: ['feijoada', 'vaca-atolada', 'strogonoff-frango', 'almondegas-sugo'], ja: ['canja', 'sopa-ervilha', 'panqueca-carne'], ac: ['arroz-branco', 'feijao-carioca', 'couve-refogada', 'farofa-cenoura'] },
      { al: ['baiao-dois', 'moqueca-peixe', 'picadinho', 'fricasse-frango'], ja: ['caldo-milho-frango', 'torta-legumes', 'sopa-batata-alho-poro'], ac: ['arroz-branco', 'feijao-carioca', 'pure-mandioca'] },
    ],
  },
};

/** Semana 1 para o resultado do quiz (site): [almoço, jantar] por dia. */
export function semanaSite(pid) {
  const s = PLANOS[pid].semanas[0];
  const frase = (id) => {
    const t = curto(id);
    const f = t.charAt(0) + t.slice(1).toLowerCase();
    const ac = acompDo(s, id);
    const lst = ac.replace(/, ([^,]+)$/, ' e $1');
    return ac ? `${f}${/ com /.test(f) ? (/ e |, /.test(lst) ? ', ' : ' e ') : ' com '}${lst}` : f;
  };
  return grade(s).map(([a, j]) => [frase(a), frase(j)]);
}

export const ORDEM = ['economica', 'corrida', 'pratico', 'equilibrado', 'caseira'];
const DIAS = ['Dia 1', 'Dia 2', 'Dia 3', 'Dia 4', 'Dia 5', 'Dia 6', 'Dia 7'];

/** Grade da semana: [almoço, jantar] por dia (ids). */
export function grade(s) {
  const [A, B, Cc, D] = s.al;
  const [E, F, G] = s.ja;
  return [[A, E], [B, F], [Cc, G], [D, E], [A, D], [B, F], [Cc, G]];
}

/** Validação dos planos: ids existem, cada prato 2x, nada repetido no mês. */
export function validarPlanos() {
  const erros = [];
  for (const [pid, p] of Object.entries(PLANOS)) {
    const vistos = new Map();
    p.semanas.forEach((s, i) => {
      for (const id of [...s.al, ...s.ja, ...s.ac]) if (!porId[id]) erros.push(`${pid} S${i + 1}: receita "${id}" não existe`);
      for (const id of [...s.al, ...s.ja]) {
        if (vistos.has(id)) erros.push(`${pid}: "${id}" repetida (S${vistos.get(id)} e S${i + 1})`);
        vistos.set(id, i + 1);
      }
      const g = grade(s).flat();
      for (const id of [...s.al, ...s.ja]) if (g.filter((x) => x === id).length !== 2) erros.push(`${pid} S${i + 1}: ${id} não aparece 2x`);
      grade(s).forEach(([a, j], d) => a === j && erros.push(`${pid} S${i + 1} dia ${d + 1}: mesmo prato no almoço e jantar`));
    });
  }
  return erros;
}

/* ---------------------------------------------------------------- textos curtos */

const curto = (id) => porId[id].nome.replace(/\s*\(.*?\)\s*/g, ' ').trim();
const nOf = (id) => porId[id].num;
const direto = (id) => /direto|sem descongelar/i.test(porId[id].a);
const ehMarmita = (id) => porId[id].cat === 'marmitas';
const acompDo = (s, id) => {
  const r = porId[id];
  if (ehMarmita(id) || ['sopas', 'acomp'].includes(r.cat) || /galinhada|baiao|carreteiro|escondidinho-carne-seca/.test(id)) return '';
  if (/lasanha|macarrao|penne|nhoque|mac-cheese|yakisoba|panqueca|torta|omelete|pizza|esfiha|empadao|pastel|canelone|rondelli|conchiglione|pastitsio|risoto|quibe|hamburguer|burrito|abobrinha-recheada|escondidinho/.test(id))
    return /legumes/i.test(r.nome) ? '' : s.ac.includes('legumes-branqueados') ? 'legumes' : s.ac.includes('legumes-assados') ? 'legumes assados' : '';
  const base = [];
  const arroz = s.ac.find((a) => /^arroz/.test(a));
  if (arroz) base.push(arroz === 'arroz-integral' ? 'arroz integral' : 'arroz');
  if (s.ac.some((a) => /^feijao/.test(a)) && !/feijao|baiao|feijoada|tropeiro/.test(id)) base.push('feijão');
  const extra = s.ac.find((a) => /^(pure|polenta|couve|legumes|farofa)/.test(a));
  if (extra && !(/^(pure|polenta)/.test(extra) && /batata|mandioca|purê|polenta/i.test(r.nome)) && !(/^legumes/.test(extra) && /legumes|brócolis/i.test(r.nome))) base.push({ 'pure-batata': 'purê', 'pure-mandioca': 'purê de mandioca', 'polenta-forno': 'polenta', 'couve-refogada': 'couve', 'legumes-branqueados': 'legumes', 'legumes-assados': 'legumes assados', 'farofa-cenoura': 'farofa' }[extra]);
  return base.join(', ');
};

/* ---------------------------------------------------------------- lista de compras */

const BASICOS = new Set(['oleo', 'azeite', 'acucar', 'farinha_trigo', 'vinagre', 'amido_milho', 'molho_ingles', 'shoyu', 'mostarda', 'ketchup', 'mel', 'fuba']);

/** Soma os ingredientes das receitas (fator aplicado). */
export function somar(ids, fator) {
  const tot = {};
  for (const id of ids) {
    for (const i of porId[id].ing) {
      if (i[0].startsWith('#')) continue;
      for (const [ch, q] of partes(i)) tot[ch] = (tot[ch] || 0) + (q || 0) * fator;
    }
  }
  return tot;
}

const br = (v, d = 1) => v.toLocaleString('pt-BR', { maximumFractionDigits: d });
function qtdTexto(ch, q) {
  const g = ING[ch];
  if (!q) return ['a gosto', ''];
  if (g.kg) {
    const r = Math.ceil(q / 100) * 100;
    return [r >= 1000 ? `${br(r / 1000)} kg` : `${r} g`, ''];
  }
  if (g.emb) {
    const [tam, um, varios] = g.emb;
    const n = Math.max(1, Math.ceil(q / tam - 0.08));
    if (tam === 1) {
      const palavra = n === 1 ? um : varios;
      return [g.n.toLowerCase().startsWith(um.toLowerCase()) ? `${n}` : `${n} ${palavra}`, ''];
    }
    const usa = g.u === 'un' ? `${Math.ceil(q)} ${{ alho: 'dentes', ovo: 'ovos' }[ch] || 'un.'}` : q >= 1000 ? `${br(q / 1000)} ${g.u === 'ml' ? 'L' : 'kg'}` : `${Math.round(q)} ${g.u}`;
    const sobra = n * tam - q > tam * 0.35;
    return [`${n} ${n === 1 ? um : varios}`, sobra ? `usa ${usa}` : ''];
  }
  if (g.u === 'un') return [`${Math.ceil(q)}`, ''];
  return [q >= 1000 ? `${br(q / 1000)} ${g.u === 'ml' ? 'L' : 'kg'}` : `${Math.round(q)} ${g.u}`, ''];
}

/** Itens organizados por seção: { secao: [[nome, qtd, nota]] }, despensa e básicos à parte. */
export function itensLista(tot) {
  const secoes = {};
  const despensa = [];
  const basicos = [];
  for (const [ch, q] of Object.entries(tot)) {
    const g = ING[ch];
    if (!g || g.oculto) continue;
    if (g.desp && !g.emb) { despensa.push(g.n); continue; }
    const [qt, nota] = qtdTexto(ch, q);
    if (g.desp) { despensa.push(`${g.n} (${qt})`); continue; }
    if (BASICOS.has(ch)) { basicos.push([g.n, q ? (g.u === 'g' || g.u === 'ml' ? `usa ${q >= 1000 ? br(q / 1000) + (g.u === 'ml' ? ' L' : ' kg') : Math.round(q / 5) * 5 + ' ' + g.u}` : qt) : 'a gosto']); continue; }
    const s = g.desp ? 'despensa' : g.s;
    (secoes[s] ||= []).push([g.n, qt, nota]);
  }
  for (const s in secoes) secoes[s].sort((a, b) => a[0].localeCompare(b[0], 'pt-BR'));
  despensa.sort((a, b) => a.localeCompare(b, 'pt-BR'));
  basicos.sort((a, b) => a[0].localeCompare(b[0], 'pt-BR'));
  return { secoes, despensa, basicos };
}

const ICS = { acougue: '🥩', horti: '🥦', frios: '🧀', mercearia: '🥫', graos: '🌾', padaria: '🥖', despensa: '🧂' };
const COR_SEC = { acougue: CAT.carne, horti: CAT.sopas, frios: CAT.massas, mercearia: CAT.frango, graos: CAT.trad, padaria: CAT.veg, despensa: CAT.acomp };

/** Divide as seções em páginas (estimativa de linhas em 2 colunas). */
function paginarSecoes(secoes, cap1, capN, quebraAntes = '') {
  const ordem = Object.keys(SECOES).filter((s) => secoes[s]?.length);
  const blocos = [];
  for (const s of ordem) {
    const itens = secoes[s];
    // seção grande pode ser quebrada em pedaços
    for (let i = 0; i < itens.length; i += 22) blocos.push({ s, itens: itens.slice(i, i + 22), cont: i > 0 });
  }
  const linhas = (b) => 2.4 + b.itens.reduce((t, [n, q, nota]) => t + ((n.length + q.length + (nota ? nota.length + 3 : 0)) > 40 ? 1.75 : 1), 0);
  const pags = [[]];
  let usado = 0;
  for (const b of blocos) {
    const cap = pags.length === 1 ? cap1 : capN;
    if ((usado + linhas(b) > cap || (b.s === quebraAntes && !b.cont)) && pags.at(-1).length) { pags.push([]); usado = 0; }
    pags.at(-1).push(b);
    usado += linhas(b);
  }
  return pags;
}

const blocoSecao = (b) => {
  const cor = COR_SEC[b.s];
  return `<div class="ls-sec" style="--ac:${cor.cor};--tx:${cor.tx};--cl:${cor.cl}"><div class="ls-h"><span>${ICS[b.s]}</span>${SECOES[b.s]}${b.cont ? ' (cont.)' : ''}</div>
  <ul class="ls">${b.itens.map(([n, q, nota]) => `<li><span class="nm">${esc(n)}</span><span class="qt">${q}${nota ? `<i>${nota}</i>` : ''}</span></li>`).join('')}</ul></div>`;
};

/* ---------------------------------------------------------------- cardápio (PDF) */

const fmtTempo = (min) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? ` ${String(min % 60).padStart(2, '0')}` : ''}`);
const fmtH = (min) => `${Math.floor(min / 60)}h${min % 60 ? String(min % 60).padStart(2, '0') : ''}`;

function tempoPreparo(ids) {
  const soma = ids.reduce((t, id) => t + porId[id].t, 0);
  const est = Math.round((soma * 0.5) / 30) * 30; // tarefas em paralelo: forno, pressão e fogão ao mesmo tempo
  return [Math.max(120, est - 30), est + 30];
}

const vesperaDe = (ids) => ids.filter((id) => porId[id].prep.some((p) => /(deixe|deixar|coloque|ponha|hidrate)[^.]{0,40}de molho|na véspera|noite anterior/i.test(p)));

/** Ordem do dia de preparo: o que demora mais e roda sozinho primeiro. */
function ordemPreparo(s) {
  const todos = [...s.ac, ...s.al, ...s.ja];
  const peso = (id) => {
    const r = porId[id];
    const txt = r.prep.join(' ');
    let p = r.t;
    if (/pressão/i.test(txt)) p += 120;
    if (/^feijao-(carioca|preto)|^arroz-/.test(id)) p += /^feijao/.test(id) ? 200 : -40;
    if (r.cat === 'sopas') p += 30;
    if (/monte|montagem|recheie|enrole|camadas/i.test(txt)) p -= 60;
    return p;
  };
  return todos.sort((a, b) => peso(b) - peso(a));
}

const trocasReais = (id) => Object.entries(porId[id].tr || {}).filter(([, v]) => v && !/^(já é|já não|a receita não leva|não leva)/i.test(v));

const chipCat = (id) => {
  const c = CAT[porId[id].cat];
  return `<span class="cp-n" style="background:${c.cl};color:${c.tx}">${nOf(id)}</span>`;
};

const linhaRec = (id, extra = '') => `<li>${chipCat(id)}<span class="cp-t">${esc(curto(id))}${extra}</span></li>`;

function paginasAjustes(P, meia, n0) {
  const pratos = P.semanas.flatMap((s) => [...s.al, ...s.ja]);
  const conta = (k) => pratos.filter((id) => trocasReais(id).some(([kk]) => kk === k)).length;
  const qtd = (k) => { const c = conta(k); return c ? `Neste cardápio, **${c} ${c === 1 ? 'prato tem' : 'pratos têm'} troca** na página "Trocas para a sua casa" da semana.` : 'Neste cardápio, nenhum prato precisa de troca.'; };
  const pess = meia
    ? [['1 pessoa', 'Meia receita', '4 potes de 1 porção', 'Só as Semanas 1 e 2 neste mês*'], ['2 pessoas', 'Meia receita', '2 potes de 2 porções', 'Como está'], ['3 ou 4', 'Receita inteira', '2 potes de 4 porções', 'Dobre as quantidades'], ['5 ou mais', 'Receita × 1,5', '2 potes de 6 porções', 'Multiplique por 3']]
    : [['1 pessoa', 'Meia receita', '4 potes de 1 porção', 'Só as Semanas 1 e 2, pela metade*'], ['2 pessoas', 'Meia receita', '2 potes de 2 porções', 'Divida por 2'], ['3 ou 4', 'Receita inteira', '2 potes de 4 porções', 'Como está'], ['5 ou mais', 'Receita × 1,5', '2 potes de 6 porções', 'Multiplique por 1,5']];
  const p1 = pagina(`
    ${cabeca('Feito para a sua casa', 'Ajustes conforme o seu quiz', 'O seu cardápio foi escolhido pelo perfil da sua casa. Aqui estão os ajustes finos de cada resposta do quiz: ache a sua linha e siga.')}
    <div><p class="rt">${icone('pessoas', C.teal)} Quantas pessoas comem</p>
    ${tabela(['Sua casa', 'Faça', 'Congele em', 'Lista de compras'], pess.map(([a, b, c, d]) => [`<b>${a}</b>`, b, c, d]))}
    <p class="small" style="margin-top:1.2mm">* Para 1 pessoa, cada prato rende 4 refeições: faça as Semanas 1 e 2 neste mês e as Semanas 3 e 4 no próximo. Arroz, óleo e temperos de pacote quase nunca mudam: confira em casa antes de comprar a mais.</p></div>
    <div><p class="rt">${icone('check', C.teal)} O que alguém em casa não come</p>
    <div class="aj">
      <div><span class="chip k-teal">Sem lactose</span><p>${md(qtd('lactose'))} Leite, creme e queijos sem lactose funcionam na mesma medida.</p></div>
      <div><span class="chip k-lar">Sem carne vermelha</span><p>${md(qtd('vermelha'))} Frango na mesma quantidade, cozinhando um pouco menos.</p></div>
      <div><span class="chip k-lar">Sem porco</span><p>${md(qtd('porco'))} Bacon, linguiça e calabresa saem ou viram frango defumado ou peito de peru.</p></div>
      <div><span class="chip k-mel">Sem pimenta</span><p>Toda pimenta das receitas é opcional: deixe de fora, sem trocar nada. Sirva à parte para quem gosta.</p></div>
      <div><span class="chip k-suave">Cebola aparente</span><p>Bata a cebola no liquidificador com 2 colheres de água ou rale fino. Ela some no molho e o sabor fica.</p></div>
      <div><span class="chip k-escuro">Alergias</span><p>Confira o rodapé de cada receita no livro e o <b>Guia de Substituições</b> (bônus).</p></div>
    </div></div>`, { n: n0, cls: 'cd' });
  const p2 = pagina(`
    ${cabeca('Feito para a sua casa', 'Freezer, rotina e experiência')}
    <div><p class="rt">${icone('floco', C.teal)} Tamanho do freezer</p>
    <div class="aj aj3">
      <div><span class="chip k-teal">Pequeno</span><p>Congele em <b>sacos achatados</b> e guarde de pé, como livros. Se não couber, divida o preparo em 2 dias (veja a página do dia de preparo).</p></div>
      <div><span class="chip k-teal">Médio</span><p>A semana inteira cabe: <b>${meia ? '14 potes de 2 porções' : '14 potes de 4 porções'}</b> mais as bases. Siga o cardápio como está.</p></div>
      <div><span class="chip k-teal">Grande</span><p>Pode <b>adiantar 2 semanas</b> num só dia: faça o preparo da Semana 1 e da Semana 2 juntos e ganhe um fim de semana livre.</p></div>
    </div>
    <p class="small" style="margin-top:1.2mm">O <b>Guia do Freezer Organizado</b> (bônus) tem o mapa de gavetas para cada tamanho.</p></div>
    <div><p class="rt">${icone('calendario', C.teal)} Sua rotina</p>
    <div class="aj aj3">
      <div><span class="chip k-lar">Cozinha no fim de semana</span><p>É o plano padrão: <b>1 dia de preparo</b> antes de cada semana.</p></div>
      <div><span class="chip k-lar">Cozinha em alguns dias</span><p>Use o <b>Dia A e Dia B</b> de cada dia de preparo: duas sessões menores no lugar de uma longa.</p></div>
      <div><span class="chip k-lar">Quase sem tempo</span><p>Comece pelos pratos marcados <b>Muito fácil</b> no livro e, com freezer grande, adiante 2 semanas de uma vez.</p></div>
    </div></div>
    <div><p class="rt">${icone('estrela', C.teal)} Experiência e gostos</p>
    <div class="aj">
      <div><span class="chip k-mel">Iniciante na cozinha</span><p>Leia a receita inteira antes, separe tudo na bancada e siga a <b>ordem sugerida</b>. O Guia de Preparo tem uma manhã inteira cronometrada.</p></div>
      <div><span class="chip k-mel">Quer mais de um tipo de prato</span><p>Troque <b>até 2 pratos por semana</b> por outro do mesmo capítulo do livro (frango, carne, massas, sopas, marmitas ou vegetarianas). Só esses itens mudam na lista.</p></div>
    </div></div>
    <div><p class="rt">${icone('pote', C.teal)} Antes do primeiro preparo, tenha à mão</p>
    <div class="chk">${[`${meia ? '14 potes de 500 ml' : '14 potes de 1 litro'} com tampa`, 'Sacos tipo zip para molhos, feijão e caldos', '2 assadeiras grandes para esfriar rápido', 'Etiquetas (bônus) e caneta permanente', 'Formas de alumínio para lasanha e escondidinho', 'Espaço livre no freezer (tire o gelo acumulado)'].map((t) => `<p><i></i>${t}</p>`).join('')}</div></div>
    <div class="opc" data-p="1">${chefDiz('Recado da Chef Ju', 'O cardápio é um mapa, não uma regra. Ajuste ao que a sua casa come e repita o que deu certo.')}</div>`, { n: n0 + 1, cls: 'cd' });
  return [p1, p2];
}

export function cardapio(pid) {
  const P = PLANOS[pid];
  const pags = [];
  let n = 1;
  const meia = P.fator === 0.5;

  pags.push(capaLivro({ titulo: 'Cardápio<br>de [30 Dias]', sub: `Almoço e jantar do mês inteiro, com os dias de preparo, o que tirar do freezer e as trocas para a sua casa.`, foto: P.capa, faixa: `Cardápio Sob Medida · ${P.nome}`, selo: ['30', 'DIAS'], kicker: P.nome.toLowerCase(), cor: C.laranja, itens: [['calendario', '4 dias de preparo no mês'], ['pote', '56 refeições prontas'], ['troca', 'Trocas para a sua casa']] }));
  n++;

  // como funciona
  pags.push(pagina(`
    ${cabeca('Seu plano', `${P.nome}`, P.resumo)}
    <div style="display:flex;gap:1.6mm;flex-wrap:wrap">${P.foco.map((f) => `<span class="chip k-teal">${f}</span>`).join('')}</div>
    <div class="g3">
      <div class="stat"><div class="v">4</div><div class="k">dias de preparo</div></div>
      <div class="stat"><div class="v">28</div><div class="k">pratos no mês</div></div>
      <div class="stat"><div class="v">56</div><div class="k">refeições prontas</div></div>
    </div>
    <h2>Como o mês funciona</h2>
    <ol class="passos">
      <li><span><b>Um dia de preparo por semana</b> (sábado ou domingo). Você cozinha os 7 pratos da semana e os acompanhamentos, porciona e congela.</span></li>
      <li><span><b>Cada prato vira 2 refeições.</b> ${meia ? 'Faça **meia receita** do livro: rende 4 porções, ou seja, 2 refeições para 2 pessoas.' : 'A receita do livro rende 8 porções: 2 refeições para 4 pessoas.'} Congele em 2 potes, um para cada refeição.</span></li>
      <li><span><b>Toda noite, passe para a geladeira</b> o que vai comer no dia seguinte. A coluna da direita do cardápio já diz o quê.</span></li>
      <li><span><b>Dias 29 e 30 são de repescagem:</b> potes que sobraram, acompanhamentos e o prato favorito do mês.</span></li>
    </ol>
    ${callout('dica', meia ? 'Mora sozinha ou sozinho?' : 'Sua casa tem outro tamanho?', meia ? 'Faça a mesma meia receita e congele em **4 potes de 1 porção**. O cardápio dura o dobro: siga as semanas 1 e 2 neste mês e as semanas 3 e 4 no próximo.' : 'Para **2 pessoas**, faça meia receita. Para **5 ou 6 pessoas**, multiplique por 1,5. O tempo de preparo quase não muda.')}
    <p class="small">Os números em cada prato (<span class="cp-n" style="background:${C.cremeCl};color:${C.teal}">12</span>) são os números das receitas no livro <b>150 Receitas para Congelar</b>.</p>
    <div><p class="rt">Seu kit, na ordem de uso</p>
    <div class="kit">${[
      ['1', 'Lista de Compras', 'Leve a lista da Semana 1 ao mercado'],
      ['2', 'Guia de Preparo', 'Veja como montar a manhã na cozinha'],
      ['3', 'Este cardápio', 'Siga a ordem do dia de preparo'],
      ['4', 'Livro de receitas', 'Quantidades e passo a passo de cada prato'],
    ].map(([k, t, d]) => `<div><span>${k}</span><b>${t}</b><p>${d}</p></div>`).join('')}</div></div>`, { n: n++, cls: 'cd' }));

  // ajustes conforme o quiz
  pags.push(...paginasAjustes(P, meia, n));
  n += 2;

  // mês num olhar
  pags.push(pagina(`
    ${cabeca('O mês num olhar', 'Os 28 pratos do seu mês')}
    <div class="mes">${P.semanas.map((s, i) => `<div class="mes-s">
      <div class="mes-h"><span>Semana ${i + 1}</span><span class="small">Dias ${i * 7 + 1}–${i * 7 + 7}</span></div>
      <div class="mes-c"><p class="mes-t">Almoços</p><ul class="cp">${s.al.map((id) => linhaRec(id)).join('')}</ul></div>
      <div class="mes-c"><p class="mes-t">Jantares</p><ul class="cp">${s.ja.map((id) => linhaRec(id)).join('')}</ul>
      <p class="mes-t" style="margin-top:1.4mm">Base da semana</p><ul class="cp">${s.ac.map((id) => linhaRec(id)).join('')}</ul></div>
    </div>`).join('')}</div>`, { n: n++, cls: 'cd' }));

  P.semanas.forEach((s, i) => {
    const sem = i + 1;
    const dia0 = i * 7;
    const ordem = ordemPreparo(s);
    const [t1, t2] = tempoPreparo([...s.al, ...s.ja, ...s.ac]);
    const vesp = vesperaDe([...s.al, ...s.ja, ...s.ac]);
    const potes = (s.al.length + s.ja.length) * 2;

    // dia de preparo
    pags.push(pagina(`
      <div class="sem-top"><div><p class="eb">Semana ${sem} · antes do Dia ${dia0 + 1}</p><h1 style="margin-top:1.2mm">Dia de preparo</h1></div><div class="sem-n">${sem}</div></div>
      <div class="g3">
        <div class="stat"><div class="v">${fmtH(t1)}–${fmtH(t2)}</div><div class="k">tempo na cozinha</div></div>
        <div class="stat"><div class="v">${s.al.length + s.ja.length} + ${s.ac.length}</div><div class="k">pratos + bases</div></div>
        <div class="stat"><div class="v">${potes} potes</div><div class="k">${meia ? 'de 2 porções' : 'de 4 porções'}</div></div>
      </div>
      ${vesp.length ? callout('atencao', 'Na véspera', `Deixe de molho na água: ${vesp.map((id) => `**${curto(id)}** (${nOf(id)})`).join(', ')}. Confira os detalhes no passo a passo da receita.`) : ''}
      <div><p class="rt">Ordem sugerida</p>
      <ol class="ordem">${ordem.map((id) => {
        const r = porId[id];
        const sopa = r.cat === 'sopas';
        const nota = /^feijao-(carioca|preto)/.test(id) ? 'comece por ele: vai para a pressão e cozinha sozinho' : /^arroz/.test(id) ? 'enquanto o resto cozinha; esfrie espalhado na assadeira' : sopa ? 'fica no fogo baixo enquanto você monta o resto' : /forno|escondidinho|torta|lasanha|empad|canelone|rondelli|conchiglione|pizza|esfiha|pastel/i.test(r.nome) ? 'monte e congele cru ou assado, como diz a receita' : '';
        const ab = [s.al[2], s.ja[2], s.al[3]].includes(id) ? '<span class="ab b">B</span>' : '<span class="ab">A</span>';
        return `<li>${chipCat(id)}<div>${ab}<b>${esc(curto(id))}</b><span class="small"> · ${fmtTempo(r.t)}${meia ? ' · meia receita' : ''}${nota ? ` · ${nota}` : ''}</span></div></li>`;
      }).join('')}</ol></div>
      <div class="divide"><p class="tt">Prefere dividir em 2 dias?</p><p>Faça os itens <span class="ab">A</span> antes do Dia ${dia0 + 1} e os itens <span class="ab b">B</span> na noite do Dia ${dia0 + 2}. Os pratos do Dia ${dia0 + 3} ficam na geladeira, sem congelar.</p></div>
      <div class="opc" data-p="1">${chefDiz('Segredo do preparo', 'Lave e pique **todas** as cebolas, alhos e legumes da semana logo no começo. Depois é só ir pegando: corta o tempo pela metade.')}</div>`, { n: n++, cls: 'cd' }));

    // cardápio da semana
    const g = grade(s);
    const linhas = g.map(([a, j], d) => {
      const amanha = g[d + 1] || (P.semanas[i + 1] ? grade(P.semanas[i + 1])[0] : null);
      const tirar = amanha ? [...new Set(amanha)].filter((id) => !direto(id)).map(curto) : [];
      const acA = acompDo(s, a);
      const acJ = acompDo(s, j);
      return `<tr><td class="dd"><b>${dia0 + d + 1}</b></td>
        <td>${chipCat(a)} <b>${esc(curto(a))}</b>${acA ? `<span class="ac">+ ${acA}</span>` : ''}</td>
        <td>${chipCat(j)} <b>${esc(curto(j))}</b>${acJ ? `<span class="ac">+ ${acJ}</span>` : ''}</td>
        <td class="tir">${d === 6 ? (P.semanas[i + 1] ? `Amanhã é dia de preparo da Semana ${sem + 1}: deixe na geladeira, sem congelar, os pratos do Dia ${dia0 + 8}` : 'Dias 29 e 30: repescagem (última página)') : tirar.length ? tirar.join(' · ') : 'vão direto do freezer'}</td></tr>`;
    }).join('');
    pags.push(pagina(`
      <div class="sem-top"><div><p class="eb">Semana ${sem} · Dias ${dia0 + 1} a ${dia0 + 7}</p><h1 style="margin-top:1.2mm">Cardápio da semana</h1></div><div class="sem-n">${sem}</div></div>
      <table class="t cdt"><tr><th>Dia</th><th>Almoço</th><th>Jantar</th><th>À noite, passe para a geladeira</th></tr>${linhas}</table>
      ${callout('segredo', 'Reaquecer sem erro', 'Pratos com molho: panela tampada em fogo baixo ou micro-ondas, mexendo na metade. Assados (lasanha, escondidinho, tortas): forno ou air fryer. Cada receita do livro diz o tempo certo em **Na hora de comer**.')}`, { n: n++, cls: 'cd' }));

    // trocas da semana
    const comTroca = [...s.al, ...s.ja].filter((id) => trocasReais(id).length);
    const TROCA = { lactose: ['Sem lactose', 'k-teal'], vermelha: ['Sem carne vermelha', 'k-lar'], porco: ['Sem porco', 'k-lar'], pimenta: ['Sem pimenta', 'k-mel'], cebola: ['Cebola aparente', 'k-suave'], outros: ['Outras', 'k-escuro'] };
    pags.push(pagina(`
      <div class="sem-top"><div><p class="eb">Semana ${sem} · personalize</p><h1 style="margin-top:1.2mm">Trocas para a sua casa</h1></div><div class="sem-n">${sem}</div></div>
      <p class="lead">Tem alguém que não come lactose, carne vermelha, porco ou pimenta, ou criança que tira a cebola do prato? Faça estas trocas na hora de cozinhar. ==O resto da receita não muda.==</p>
      <div class="trc">${comTroca.map((id) => `<div class="trc-i">${chipCat(id)}<div><b>${esc(curto(id))}</b>${trocasReais(id).map(([k, v]) => `<p><span class="chip ${TROCA[k][1]}">${TROCA[k][0]}</span> ${md(v)}</p>`).join('')}</div></div>`).join('')}</div>
      ${[...s.al, ...s.ja].length > comTroca.length ? `<p class="small">Os outros pratos da semana já servem para todos como estão.</p>` : ''}`, { n: n++, cls: 'cd' }));
  });

  // repescagem
  pags.push(pagina(`
    ${cabeca('Dias 29 e 30', 'Repescagem', 'Os dois últimos dias do mês não pedem preparo. São para usar o que ficou no freezer e fechar o mês sem desperdício.')}
    <div class="g2">
      <div class="box b-teal"><h3>O que costuma sobrar</h3>${lista(['Porções de arroz, feijão e purê', 'Meio pote de molho ou de sopa', 'Um ou outro prato que alguém não estava em casa para comer'], 'pt')}</div>
      <div class="box b-lar"><h3>Ideias para os 2 dias</h3>${lista(['**Prato montado:** arroz + feijão + a proteína que sobrou', '**Sopa da casa:** junte os restos de sopa e legumes', '**Noite do favorito:** repita o prato que mais fez sucesso no mês'], 'pt')}</div>
    </div>
    <h2>E no mês que vem?</h2>
    <ol class="passos">
      <li><span>Repita o cardápio trocando <b>1 ou 2 pratos por semana</b> por outras receitas do mesmo capítulo do livro.</span></li>
      <li><span>Mantenha os pratos que a família amou. Troque o que não fez sucesso.</span></li>
      <li><span>Use o <b>índice prático</b> do livro (receitas de até 30 min, sem lactose, que vão direto ao forno) para escolher rápido.</span></li>
    </ol>
    ${chefDiz('Recado da Chef Ju', 'No segundo mês você já sabe a ordem do preparo de cor. É aí que o Menu no Freezer vira hábito, e o domingo inteiro na cozinha vira uma manhã.')}`, { n: n++, cls: 'cd' }));
  return pags;
}

export function listaCompras(pid) {
  const P = PLANOS[pid];
  const meia = P.fator === 0.5;
  const pags = [];
  let n = 1;
  pags.push(capaLivro({ titulo: 'Lista de<br>[Compras]', sub: `Uma lista por semana e a lista do mês, organizadas por seção do mercado, com as quantidades calculadas das receitas.`, foto: 'cap/compras.jpg', faixa: `Cardápio Sob Medida · ${P.nome}`, selo: ['4', 'SEMANAS'], kicker: P.nome.toLowerCase(), cor: C.teal, itens: [['carrinho', 'Por seção do mercado'], ['check', 'Quantidades calculadas'], ['lista', 'Semana a semana e mês']] }));
  n++;

  pags.push(pagina(`
    ${cabeca('Antes de ir ao mercado', 'Como usar a sua lista', `Cada lista foi calculada somando os ingredientes de todas as receitas da semana do seu cardápio, já ==para ${P.pessoas}==. Nada a mais, nada esquecido.`)}
    <ol class="passos">
      <li><span><b>Confira a despensa primeiro.</b> No fim de cada lista estão os temperos e básicos (óleo, sal, farinha). Marque só o que estiver acabando.</span></li>
      <li><span><b>Siga as seções na ordem do mercado.</b> Açougue, hortifrúti, frios, mercearia e grãos: você passa uma vez por cada corredor.</span></li>
      <li><span><b>Embalagens já arredondadas.</b> A lista diz quantos pacotes, latas ou caixinhas levar. Quando sobra bastante, aparece “usa X” para você aproveitar o resto na semana seguinte.</span></li>
      <li><span><b>Compre a carne no dia ou na véspera do preparo.</b> Hortifrúti também. Grãos e mercearia podem ser comprados de uma vez com a lista do mês.</span></li>
    </ol>
    ${tabela(['Sua casa', 'Quantidades'], meia ? [['1 pessoa', 'Use a lista como está e congele 4 potes de 1 porção. Dura o dobro do tempo.'], ['2 pessoas', '**Use a lista como está**'], ['3 ou 4 pessoas', 'Dobre as quantidades (receita inteira do livro)']] : [['1 ou 2 pessoas', 'Metade das quantidades'], ['3 ou 4 pessoas', '**Use a lista como está**'], ['5 ou 6 pessoas', 'Multiplique por 1,5']])}
    ${callout('dica', 'Economize mais', 'Compre frango e carne em bandejas maiores ou no atacado e congele já porcionado. Legumes da estação saem mais baratos: troque abobrinha por chuchu, brócolis por couve-flor, e assim por diante. O **Guia de Substituições** (bônus) tem todas as trocas.')}`, { n: n++, cls: 'cd' }));

  const paginasLista = (titulo, eb, ids, sub, quebra = '') => {
    const { secoes, despensa, basicos } = itensLista(somar(ids, P.fator));
    const grupos = paginarSecoes(secoes, 88, 108, quebra);
    grupos.forEach((bl, k) => {
      const ultima = k === grupos.length - 1;
      pags.push(pagina(`
        <div class="sem-top"><div><p class="eb">${eb}${k ? ' · continuação' : ''}</p><h1 style="margin-top:1.2mm">${titulo}</h1>${!k && sub ? `<p class="small" style="margin-top:1mm">${sub}</p>` : ''}</div></div>
        <div class="lsc">${bl.map(blocoSecao).join('')}</div>
        ${ultima ? `<div class="desp"><p><b>Confira em casa (básicos):</b> ${basicos.map(([n2, q]) => `${esc(n2)} <i>(${q})</i>`).join(' · ')}</p>
        <p><b>Temperos:</b> ${despensa.map(esc).join(' · ')}</p></div>` : ''}`, { n: n++, cls: 'cd' }));
    });
  };

  P.semanas.forEach((s, i) => {
    const ids = [...s.al, ...s.ja, ...s.ac];
    paginasLista(`Semana ${i + 1}`, `Lista de compras · ${P.pessoas}`, ids, `Para: ${ids.map(curto).join(', ')}.`);
  });
  paginasLista('Lista do mês', 'As 4 semanas somadas', P.semanas.flatMap((s) => [...s.al, ...s.ja, ...s.ac]), 'Para quem prefere fazer uma compra grande. Carnes e hortifrúti duram mais se comprados semana a semana.', 'frios');
  return pags;
}

export const CSS_PLANO = /* css */ `
.kit{display:grid;grid-template-columns:repeat(4,1fr);gap:1.8mm}
.kit>div{position:relative;background:${C.cremeCl};border-radius:2.6mm;padding:2.4mm 2.4mm 2.2mm;border-top:.9mm solid ${C.teal}}
.kit>div:nth-child(2){border-color:${C.laranja}}.kit>div:nth-child(3){border-color:${C.mel}}.kit>div:nth-child(4){border-color:${C.petroleo}}
.kit span{display:inline-grid;place-items:center;width:5mm;height:5mm;border-radius:50%;background:${C.petroleo};color:#fff;font-weight:900;font-size:7pt}
.kit b{display:block;font-size:8pt;line-height:1.15;margin-top:1.2mm}
.kit p{font-size:6.9pt;line-height:1.3;margin-top:.6mm}
.aj{display:grid;grid-template-columns:1fr 1fr;gap:1.8mm}
.aj.aj3{grid-template-columns:1fr 1fr 1fr}
.aj>div{background:#fff;border:.3mm solid ${C.cremeEsc};border-radius:2.6mm;padding:2mm 2.4mm}
.aj p{font-size:7.6pt;line-height:1.38;margin-top:1mm}
.divide{border:.35mm dashed ${C.teal};border-radius:2.8mm;padding:2mm 3mm;font-size:7.6pt;line-height:1.38;background:${C.tealCl}66}
.divide .tt{font-weight:900;font-size:6.6pt;letter-spacing:.14em;text-transform:uppercase;color:${C.tealEsc};margin-bottom:.6mm}
.divide p+p{margin-top:.5mm}
.ab{display:inline-grid;place-items:center;width:3.6mm;height:3.6mm;border-radius:1mm;background:${C.teal};color:#fff;font-weight:900;font-size:5.8pt;margin-right:1.2mm;vertical-align:.2mm}
.ab.b{background:${C.laranja}}
.chk{display:grid;grid-template-columns:1fr 1fr;gap:1.2mm 3mm}
.chk p{display:flex;align-items:center;gap:1.8mm;font-size:7.8pt;padding:1.3mm 0;border-bottom:.3mm dotted ${C.cremeEsc}}
.chk i{flex-shrink:0;width:3.2mm;height:3.2mm;border:.4mm solid ${C.teal};border-radius:.8mm}
.cp{list-style:none;display:flex;flex-direction:column;gap:.9mm}
.cp li{display:flex;gap:1.6mm;align-items:flex-start;font-size:8pt;line-height:1.3}
.cp-n{display:inline-grid;place-items:center;min-width:6mm;height:4.4mm;padding:0 1mm;border-radius:1.4mm;font-weight:900;font-size:6.6pt;flex-shrink:0;vertical-align:.2mm}
.cp-t{padding-top:.2mm}
.mes{display:grid;grid-template-columns:1fr 1fr;gap:2.4mm;flex:1}
.mes .cp li{font-size:7.6pt}.mes .cp{gap:.7mm}
.mes-s{border-radius:3.2mm;background:${C.cremeCl};padding:2.6mm 2.8mm;display:flex;flex-direction:column;gap:1.6mm}
.mes-h{display:flex;justify-content:space-between;align-items:baseline;font-weight:900;font-size:10pt;color:${C.teal};border-bottom:.3mm solid ${C.cremeEsc};padding-bottom:1mm}
.mes-t{font-weight:900;font-size:6.2pt;letter-spacing:.14em;text-transform:uppercase;color:${C.larEsc};margin-bottom:.8mm}
.sem-top{display:flex;justify-content:space-between;align-items:flex-start;gap:3mm}
.sem-n{flex-shrink:0;width:13mm;height:13mm;border-radius:3.4mm;background:linear-gradient(135deg,${C.teal},${C.tealEsc});color:#fff;display:grid;place-items:center;font-weight:900;font-size:17pt}
.rt{font-weight:900;font-size:6.8pt;letter-spacing:.16em;text-transform:uppercase;color:${C.tealEsc};margin-bottom:1.6mm}
ol.ordem{list-style:none;counter-reset:o;display:flex;flex-direction:column;gap:1.3mm}
ol.ordem li{counter-increment:o;display:flex;gap:2mm;align-items:flex-start;font-size:8.4pt;line-height:1.35;padding:1.3mm 2mm;border-radius:2.4mm;background:${C.cremeCl}}
ol.ordem li::before{content:counter(o);flex-shrink:0;display:grid;place-items:center;width:4.6mm;height:4.6mm;border-radius:50%;background:${C.petroleo};color:#fff;font-weight:900;font-size:6.6pt;margin-top:-.1mm}
table.cdt{font-size:7.5pt}
table.cdt td{padding:1.8mm 1.8mm}
table.cdt th{padding:1.6mm 1.8mm}
table.cdt td.dd{text-align:center;width:7mm}
table.cdt td.dd b{display:inline-grid;place-items:center;width:6.4mm;height:6.4mm;border-radius:50%;background:${C.petroleo};color:#fff;font-size:7.6pt}
table.cdt .ac{display:block;color:${C.petroleo}a0;font-size:6.9pt;margin-top:.4mm;font-weight:700}
table.cdt td.tir{width:27%;font-size:6.9pt;color:${C.tealEsc};font-weight:700;background:${C.tealCl}!important}
.trc{display:flex;flex-direction:column;gap:1.8mm}
.trc-i{display:flex;gap:2mm;align-items:flex-start;padding:2mm 2.4mm;border-radius:2.8mm;border:.3mm solid ${C.cremeEsc};font-size:8pt;line-height:1.4}
.trc-i p{margin-top:.8mm}.trc-i p+p{margin-top:.8mm}
.trc-i .chip{font-size:6pt;padding:.4mm 1.8mm;margin-right:.6mm}
.lsc{columns:2;column-gap:4mm;flex:1}
.ls-sec{break-inside:avoid;margin-bottom:2.6mm}
.ls-h{display:flex;align-items:center;gap:1.4mm;font-weight:900;font-size:7pt;letter-spacing:.1em;text-transform:uppercase;color:var(--tx);background:var(--cl);border-radius:2mm;padding:1mm 2mm;margin-bottom:1.2mm}
ul.ls{list-style:none;display:flex;flex-direction:column;gap:.8mm}
ul.ls li{display:flex;gap:1.6mm;align-items:flex-start;font-size:7.7pt;line-height:1.3}
ul.ls li::before{content:'';flex-shrink:0;width:2.8mm;height:2.8mm;margin-top:.2mm;border-radius:.8mm;border:.33mm solid var(--ac);background:#fff}
ul.ls .nm{flex:1}
ul.ls .qt{font-weight:900;text-align:right;white-space:nowrap}
ul.ls .qt i{display:block;font-style:normal;font-weight:700;font-size:6.4pt;color:${C.petroleo}90}
.desp{border-radius:3mm;background:${C.cremeCl};padding:2.4mm 3mm;font-size:7.3pt;line-height:1.45}
.desp p+p{margin-top:1mm}.desp i{font-style:normal;color:${C.petroleo}99}
`;
