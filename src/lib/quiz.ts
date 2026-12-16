/**
 * Perguntas do quiz e os 5 cardápios prontos (perfis).
 * As respostas ficam só no navegador da pessoa (sessionStorage / localStorage): nada é enviado nem salvo no servidor.
 * O perfil escolhido vai no link do checkout (sck=mnf-<perfil>) para o e-mail de entrega mandar o cardápio certo.
 *
 * IMPORTANTE: a "Semana 1" de cada perfil aparece na prévia. Mantenha igual ao PDF do cardápio daquele perfil.
 */

export type Opcao = { v: string; t: string; d?: string; icone?: string };
export type Pergunta = {
  id: string;
  titulo: string;
  sub?: string;
  multi?: boolean;
  /** valor que limpa as outras opções (ex.: "comemos de tudo") */
  exclusiva?: string;
  opcoes: Opcao[];
};

export const PERGUNTAS: Pergunta[] = [
  {
    id: 'pessoas',
    titulo: 'Para quantas pessoas você cozinha?',
    sub: 'Assim calculamos as porções e a lista de compras certinhas.',
    opcoes: [
      { v: '1', t: 'Só para mim', icone: 'user' },
      { v: '2', t: 'Para 2 pessoas', icone: 'users' },
      { v: '3-4', t: '3 a 4 pessoas', icone: 'family' },
      { v: '5+', t: '5 ou mais', icone: 'home' },
    ],
  },
  {
    id: 'objetivo',
    titulo: 'O que você mais quer mudar na sua alimentação?',
    opcoes: [
      { v: 'emagrecer', t: 'Emagrecer sem passar fome', d: 'comida de verdade, na quantidade certa', icone: 'leaf' },
      { v: 'saude', t: 'Parar de furar a dieta na correria', d: 'ter comida saudável pronta na hora da fome', icone: 'dumbbell' },
      { v: 'economia', t: 'Gastar menos no mercado e no delivery', icone: 'wallet' },
      { v: 'tempo', t: 'Parar de cozinhar todo santo dia', icone: 'clock' },
    ],
  },
  {
    id: 'delivery',
    titulo: 'Quantas vezes por semana vocês pedem comida ou compram pronta?',
    sub: 'Delivery, marmita, lanche, salgado na rua... vale tudo.',
    opcoes: [
      { v: '0', t: 'Quase nunca', icone: 'check' },
      { v: '1-2', t: '1 a 2 vezes', icone: 'bike' },
      { v: '3-4', t: '3 a 4 vezes', icone: 'bike' },
      { v: '5+', t: '5 vezes ou mais', icone: 'alert' },
    ],
  },
  {
    id: 'orcamento',
    titulo: 'Quanto vocês gastam, mais ou menos, com mercado por mês?',
    sub: 'Suas receitas usam ingredientes que cabem nesse valor.',
    opcoes: [
      { v: 'ate500', t: 'Até R$ 500' },
      { v: '500-900', t: 'De R$ 500 a R$ 900' },
      { v: '900-1400', t: 'De R$ 900 a R$ 1.400' },
      { v: '1400+', t: 'Mais de R$ 1.400' },
    ],
  },
  {
    id: 'estilo',
    titulo: 'Qual estilo de comida tem mais a cara da sua casa?',
    opcoes: [
      { v: 'caseira', t: 'Comida caseira, de panela', d: 'arroz, feijão, carne de panela, escondidinho', icone: 'pot' },
      { v: 'leve', t: 'Mais leve e equilibrada', d: 'legumes, sopas, preparos com menos gordura', icone: 'salad' },
      { v: 'fit', t: 'Fit, com mais proteína', d: 'frango, carne magra, marmitas montadas', icone: 'dumbbell' },
      { v: 'variado', t: 'Um pouco de tudo', d: 'variedade para ninguém enjoar', icone: 'sparkles' },
    ],
  },
  {
    id: 'gosta',
    titulo: 'O que não pode faltar na sua mesa?',
    sub: 'Pode marcar várias.',
    multi: true,
    opcoes: [
      { v: 'frango', t: 'Frango', icone: 'drumstick' },
      { v: 'carne', t: 'Carne', icone: 'beef' },
      { v: 'massas', t: 'Massas e lasanhas', icone: 'wheat' },
      { v: 'sopas', t: 'Sopas e caldos', icone: 'soup' },
      { v: 'marmitas', t: 'Marmitas completas', icone: 'box' },
      { v: 'vegetariano', t: 'Pratos sem carne', icone: 'carrot' },
    ],
  },
  {
    id: 'evita',
    titulo: 'Tem algo que vocês não comem?',
    sub: 'Suas receitas vêm com as trocas certas para isso.',
    multi: true,
    exclusiva: 'nada',
    opcoes: [
      { v: 'porco', t: 'Carne de porco' },
      { v: 'vermelha', t: 'Carne vermelha' },
      { v: 'pimenta', t: 'Pimenta' },
      { v: 'lactose', t: 'Leite e derivados' },
      { v: 'cebola', t: 'Cebola aparente' },
      { v: 'nada', t: 'Comemos de tudo' },
    ],
  },
  {
    id: 'rotina',
    titulo: 'Como é a sua rotina para cozinhar?',
    opcoes: [
      { v: 'fds', t: 'Só consigo cozinhar no fim de semana', icone: 'calendar' },
      { v: 'alguns', t: 'Consigo um pouco em alguns dias', icone: 'clock' },
      { v: 'cansada', t: 'Tenho tempo, mas chego cansada demais', icone: 'battery' },
      { v: 'zero', t: 'Quase não tenho tempo nenhum', icone: 'alert' },
    ],
  },
  {
    id: 'cozinha',
    titulo: 'Como você se sente na cozinha?',
    opcoes: [
      { v: 'iniciante', t: 'Sou iniciante', d: 'quero receitas bem explicadas', icone: 'sprout' },
      { v: 'medio', t: 'Me viro bem', d: 'faço o básico do dia a dia', icone: 'chef' },
      { v: 'ama', t: 'Amo cozinhar', d: 'só falta organização', icone: 'heart' },
    ],
  },
  {
    id: 'freezer',
    titulo: 'E o espaço do seu freezer?',
    sub: 'Organizamos as porções para caber no que você tem.',
    opcoes: [
      { v: 'pequeno', t: 'Pequeno', d: 'congelador de geladeira comum', icone: 'snow' },
      { v: 'medio', t: 'Médio', d: 'geladeira duplex', icone: 'snow' },
      { v: 'grande', t: 'Grande', d: 'freezer separado', icone: 'snow' },
    ],
  },
];

export type Respostas = Partial<Record<string, string | string[]>>;

export const um = (r: Respostas, id: string) => (typeof r[id] === 'string' ? (r[id] as string) : '');
export const varios = (r: Respostas, id: string) => (Array.isArray(r[id]) ? (r[id] as string[]) : []);

/* ------------------------------------------------------------------ perfis */

export type PerfilId = 'economica' | 'corrida' | 'pratico' | 'equilibrado' | 'caseira';

export type Perfil = {
  id: PerfilId;
  nome: string;
  /** frase curta que aparece no resultado */
  resumo: string;
  foco: string[];
  semana: [string, string][]; // 7 dias: [almoço, jantar]
};

export const PERFIS: Record<PerfilId, Perfil> = {
  economica: {
    id: 'economica',
    nome: 'Família Econômica',
    resumo: 'Pratos que rendem muito, com ingredientes baratos e que se repetem de forma inteligente na lista de compras: nada sobra, nada estraga.',
    foco: ['Ingredientes que rendem', 'Aproveitamento total', 'Porções família'],
    semana: [
      ['Frango desfiado ao molho de tomate com arroz e feijão', 'Caldo de feijão'],
      ['Escondidinho de mandioca com carne moída', 'Omelete de forno com legumes'],
      ['Almôndegas ao sugo com arroz e feijão', 'Canja de galinha'],
      ['Sobrecoxa assada com batatas e alecrim, arroz e feijão', 'Caldo de feijão'],
      ['Frango desfiado ao molho de tomate com arroz e feijão', 'Sobrecoxa assada com batatas e alecrim, arroz e feijão'],
      ['Escondidinho de mandioca com carne moída', 'Omelete de forno com legumes'],
      ['Almôndegas ao sugo com arroz e feijão', 'Canja de galinha'],
    ],
  },
  corrida: {
    id: 'corrida',
    nome: 'Família com Rotina Corrida',
    resumo: 'Refeições completas que saem do freezer direto para a mesa: preparo concentrado em poucos dias e marmitas prontas para a semana toda.',
    foco: ['Preparo concentrado', 'Marmitas completas', 'Do freezer para a mesa'],
    semana: [
      ['Frango cremoso com brócolis, arroz e feijão', 'Creme de abóbora com gengibre'],
      ['Carne de panela com batata e cenoura, arroz, feijão e legumes', 'Panqueca de frango com legumes'],
      ['Escondidinho de frango com purê de batata e legumes', 'Caldo de mandioca com carne'],
      ['Strogonoff de carne com arroz, feijão e legumes', 'Creme de abóbora com gengibre'],
      ['Frango cremoso com brócolis, arroz e feijão', 'Strogonoff de carne com arroz, feijão e legumes'],
      ['Carne de panela com batata e cenoura, arroz, feijão e legumes', 'Panqueca de frango com legumes'],
      ['Escondidinho de frango com purê de batata e legumes', 'Caldo de mandioca com carne'],
    ],
  },
  pratico: {
    id: 'pratico',
    nome: 'Prático para 1 ou 2 Pessoas',
    resumo: 'Porções individuais e receitas que não sobram na geladeira: você cozinha pouco, congela certo e come bem todos os dias, sem desperdício.',
    foco: ['Porções individuais', 'Zero desperdício', 'Variedade sem sobra'],
    semana: [
      ['Frango xadrez com arroz', 'Sopa de lentilha com legumes'],
      ['Escondidinho de batata-doce com frango', 'Panqueca de frango'],
      ['Risoto de frango', 'Creme de abóbora com gengibre'],
      ['Carne moída com abobrinha e arroz', 'Sopa de lentilha com legumes'],
      ['Frango xadrez com arroz', 'Carne moída com abobrinha e arroz'],
      ['Escondidinho de batata-doce com frango', 'Panqueca de frango'],
      ['Risoto de frango', 'Creme de abóbora com gengibre'],
    ],
  },
  equilibrado: {
    id: 'equilibrado',
    nome: 'Alimentação Equilibrada',
    resumo: 'Pratos leves e nutritivos, com proteína, legumes e menos gordura, montados para você comer bem sem depender de força de vontade.',
    foco: ['Mais proteína e legumes', 'Menos fritura', 'Marmitas montadas'],
    semana: [
      ['Frango grelhado, legumes assados e arroz integral', 'Creme de abóbora com gengibre'],
      ['Carne moída com abobrinha, arroz integral e legumes', 'Omelete de forno com legumes'],
      ['Frango ao curry com leite de coco, arroz integral e legumes', 'Sopa de lentilha com legumes'],
      ['Almôndegas de frango ao sugo com arroz integral e legumes', 'Creme de abóbora com gengibre'],
      ['Frango grelhado, legumes assados e arroz integral', 'Almôndegas de frango ao sugo com arroz integral e legumes'],
      ['Carne moída com abobrinha, arroz integral e legumes', 'Omelete de forno com legumes'],
      ['Frango ao curry com leite de coco, arroz integral e legumes', 'Sopa de lentilha com legumes'],
    ],
  },
  caseira: {
    id: 'caseira',
    nome: 'Comida Caseira Tradicional',
    resumo: 'O sabor de comida de casa, de panela, com as receitas que todo mundo gosta, preparadas de um jeito que congela e continua gostoso.',
    foco: ['Sabor de comida de vó', 'Receitas que todos aprovam', 'Feijão e arroz no ponto'],
    semana: [
      ['Carne de panela com batata e cenoura, arroz, feijão e legumes', 'Caldo de feijão'],
      ['Galinhada', 'Sopa de legumes com carne'],
      ['Escondidinho de carne seca', 'Panqueca de frango com legumes'],
      ['Frango ensopado com batata e cenoura, arroz, feijão e legumes', 'Caldo de feijão'],
      ['Carne de panela com batata e cenoura, arroz, feijão e legumes', 'Frango ensopado com batata e cenoura, arroz, feijão e legumes'],
      ['Galinhada', 'Sopa de legumes com carne'],
      ['Escondidinho de carne seca', 'Panqueca de frango com legumes'],
    ],
  },
};

export const ORDEM_PERFIS: PerfilId[] = ['economica', 'corrida', 'pratico', 'equilibrado', 'caseira'];
export const ehPerfil = (p: unknown): p is PerfilId => typeof p === 'string' && p in PERFIS;

/** Escolhe o cardápio pronto mais parecido com as respostas. */
export function perfilDe(r: Respostas): PerfilId {
  const pessoas = um(r, 'pessoas');
  const objetivo = um(r, 'objetivo');
  const estilo = um(r, 'estilo');
  const orc = um(r, 'orcamento');
  if (objetivo === 'emagrecer' || estilo === 'leve' || estilo === 'fit' || (objetivo === 'saude' && estilo !== 'caseira')) return 'equilibrado';
  if (pessoas === '1' || pessoas === '2') return 'pratico';
  if (objetivo === 'economia' || orc === 'ate500') return 'economica';
  if (objetivo === 'tempo' || objetivo === 'mental') return 'corrida';
  return 'caseira';
}

/* ------------------------------------------------------- números do plano */

export const numPessoas = (r: Respostas) => ({ '1': 1, '2': 2, '3-4': 4, '5+': 5 })[um(r, 'pessoas')] ?? 3;

/**
 * Economia estimada por mês (cenário ilustrativo): cada refeição de fora trocada por uma do freezer
 * economiza ~R$ 26 por pessoa (R$ 35 fora × R$ 9 em casa). Limitado ao que a página promete (até R$ 500).
 */
export function economiaMes(r: Respostas): number {
  const vezes = ({ '0': 0, '1-2': 1.5, '3-4': 3.5, '5+': 5 } as Record<string, number>)[um(r, 'delivery')] ?? 1.5;
  const pessoas = Math.min(numPessoas(r), 4);
  const fora = vezes * 4 * pessoas * 26 * 0.6; // nem toda refeição de fora vira refeição do freezer
  const desperdicio = 60 + pessoas * 15; // compra planejada: menos comida estragada
  const total = Math.round((fora + desperdicio) / 10) * 10;
  return Math.max(90, Math.min(500, total));
}

/** Refeições por mês no plano (almoço + jantar, 30 dias, porções para a casa). */
export const porcoesMes = (r: Respostas) => 60 * numPessoas(r);

/** Faixa estimada da lista de compras da Semana 1 (cenário ilustrativo). */
export function listaSemana1(r: Respostas): [number, number] {
  const base = ({ ate500: 32, '500-900': 38, '900-1400': 44, '1400+': 50 } as Record<string, number>)[um(r, 'orcamento')] ?? 40;
  const p = numPessoas(r);
  const v = base * (p === 1 ? 1.3 : p);
  return [Math.round((v * 0.9) / 10) * 10, Math.round((v * 1.1) / 10) * 10];
}

const ROTULO_EVITA: Record<string, string> = {
  porco: 'Sem carne de porco',
  vermelha: 'Trocas para quem não come carne vermelha',
  pimenta: 'Tudo sem pimenta',
  lactose: 'Trocas sem leite e derivados',
  cebola: 'Cebola batidinha, sem pedaços',
};
const ROTULO_GOSTA: Record<string, string> = {
  frango: 'frango',
  carne: 'carne',
  massas: 'massas',
  sopas: 'sopas',
  marmitas: 'marmitas',
  vegetariano: 'pratos sem carne',
};

/** Nome do prato na prévia já com a troca do Guia de Substituições (quem não come carne vermelha / porco). */
export function prato(nome: string, r: Respostas): string {
  const ev = varios(r, 'evita');
  let n = nome;
  if (ev.includes('vermelha')) {
    n = n
      .replace(/Bife à rolê/i, 'Rolê de frango')
      .replace(/à bolonhesa/i, 'de frango')
      .replace(/carne seca/i, 'frango')
      .replace(/carne moída/gi, 'frango moído')
      .replace(/Carne de panela magra/i, 'Frango de panela')
      .replace(/Carne de panela/i, 'Frango de panela')
      .replace(/Strogonoff de carne/i, 'Strogonoff de frango')
      .replace(/Almôndegas ao sugo/i, 'Almôndegas de frango ao sugo')
      .replace(/Quibe de forno/i, 'Quibe de abóbora')
      .replace(/ de carne/i, ' de frango')
      .replace(/com carne/i, 'com frango');
  }
  if (ev.includes('porco')) n = n.replace(/Caldo verde/i, 'Caldo verde com frango').replace(/Feijão tropeiro/i, 'Feijão tropeiro sem bacon');
  return n;
}

/** Ajustes que aparecem como "aplicados ao seu cardápio". */
export function ajustes(r: Respostas): string[] {
  const out: string[] = [];
  const g = varios(r, 'gosta').map((x) => ROTULO_GOSTA[x]).filter(Boolean);
  if (g.length) out.push(`Mais ${g.slice(0, 3).join(', ').replace(/, ([^,]*)$/, ' e $1')}`);
  out.push(...varios(r, 'evita').map((x) => ROTULO_EVITA[x]).filter(Boolean));
  const rot = um(r, 'rotina');
  if (rot === 'fds') out.push('Preparo concentrado no fim de semana');
  if (rot === 'alguns') out.push('Preparo dividido em 2 dias da semana');
  if (rot === 'cansada' || rot === 'zero') out.push('Só esquentar e servir nos dias corridos');
  if (um(r, 'cozinha') === 'iniciante') out.push('Receitas passo a passo para iniciantes');
  const fz = um(r, 'freezer');
  if (fz === 'pequeno') out.push('Porções planas que cabem em freezer pequeno');
  if (fz === 'grande') out.push('Opção de adiantar 2 semanas num só preparo');
  const orc = um(r, 'orcamento');
  if (orc === 'ate500' || orc === '500-900') out.push('Ingredientes baratos e da estação');
  return out;
}

/* ------------------------------------------------ mapa do mês (prévia) */

export type Cat = 'frango' | 'carne' | 'massas' | 'sopas' | 'marmitas' | 'vegetariano';
export const CATS: Record<Cat, { t: string; cor: string }> = {
  frango: { t: 'Frango', cor: '#F08A3C' },
  carne: { t: 'Carne', cor: '#B94A33' },
  massas: { t: 'Massas', cor: '#E3B23C' },
  sopas: { t: 'Sopas e caldos', cor: '#6FA35A' },
  marmitas: { t: 'Marmitas', cor: '#008A76' },
  vegetariano: { t: 'Sem carne', cor: '#9CC7B8' },
};
const PESOS: Record<PerfilId, Record<Cat, number>> = {
  economica: { frango: 4, carne: 2, massas: 2, sopas: 3, marmitas: 1, vegetariano: 1 },
  corrida: { frango: 3, carne: 2, massas: 2, sopas: 2, marmitas: 3, vegetariano: 1 },
  pratico: { frango: 3, carne: 2, massas: 2, sopas: 2, marmitas: 2, vegetariano: 1 },
  equilibrado: { frango: 4, carne: 2, massas: 1, sopas: 3, marmitas: 3, vegetariano: 2 },
  caseira: { frango: 3, carne: 3, massas: 2, sopas: 2, marmitas: 1, vegetariano: 1 },
};

/**
 * Prévia do mês sem mostrar pratos: a distribuição de almoços e jantares por tipo de prato e os dias de preparo,
 * calculados com o perfil e as respostas (gostos, restrições e rotina).
 */
export function mapaDoMes(r: Respostas, perfil: PerfilId) {
  const w = { ...PESOS[perfil] };
  for (const g of varios(r, 'gosta')) if (g in w) w[g as Cat] += 2;
  if (varios(r, 'evita').includes('vermelha')) w.carne = 0;
  const cats = Object.keys(w) as Cat[];
  const soma = cats.reduce((s, c) => s + w[c], 0);
  const total = 60;
  const cont = Object.fromEntries(cats.map((c) => [c, Math.floor((total * w[c]) / soma)])) as Record<Cat, number>;
  let falta = total - cats.reduce((s, c) => s + cont[c], 0);
  for (const c of [...cats].sort((a, b) => w[b] - w[a])) if (falta-- > 0) cont[c]++;
  const resto = { ...cont };
  const refeicoes: Cat[] = [];
  for (let i = 0; i < total; i++) {
    const evitar = new Set([refeicoes[i - 1], refeicoes[i - 2]]);
    const ord = [...cats].filter((c) => resto[c] > 0).sort((a, b) => resto[b] - resto[a]);
    const c = ord.find((x) => !evitar.has(x)) ?? ord[0];
    refeicoes.push(c);
    resto[c]--;
  }
  const rot = um(r, 'rotina');
  // igual ao cardápio em PDF: 1 dia de preparo por semana; quem cozinha em alguns dias usa o Dia A e o Dia B (noite do 2º dia)
  const preparo = rot === 'alguns' ? [2, 7, 9, 14, 16, 21, 23, 28] : [7, 14, 21, 28];
  return { dias: Array.from({ length: 30 }, (_, d) => [refeicoes[d * 2], refeicoes[d * 2 + 1]] as [Cat, Cat]), contagem: cont, preparo };
}

/** Resumo das respostas: "Feito para..." */
export function feitoPara(r: Respostas): string[] {
  const p = um(r, 'pessoas');
  const out = [p === '1' ? '1 pessoa' : p === '2' ? '2 pessoas' : p === '5+' ? '5 ou mais pessoas' : '3 a 4 pessoas'];
  const est = ({ caseira: 'comida caseira', leve: 'comida leve', fit: 'mais proteína', variado: 'cardápio variado' } as Record<string, string>)[um(r, 'estilo')];
  if (est) out.push(est);
  const rot = ({ fds: 'cozinha no fim de semana', alguns: 'cozinha em alguns dias', cansada: 'rotina cansativa', zero: 'quase sem tempo' } as Record<string, string>)[um(r, 'rotina')];
  if (rot) out.push(rot);
  const fz = ({ pequeno: 'freezer pequeno', medio: 'freezer médio', grande: 'freezer grande' } as Record<string, string>)[um(r, 'freezer')];
  if (fz) out.push(fz);
  if (um(r, 'cozinha') === 'iniciante') out.push('iniciante na cozinha');
  return out;
}
