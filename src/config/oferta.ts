/**
 * Conteúdo editável da oferta: marca, preço, checkout, entregáveis, bônus, depoimentos e FAQ.
 */

export const marca = {
  nome: 'Menu no Freezer',
  metodo: 'Método do Cardápio Sob Medida',
  slogan: 'Mais praticidade, mais economia, mais sabor.',
  suporte: process.env.NEXT_PUBLIC_SUPORTE_EMAIL || 'suporte@menunofreezer.com.br',
};

/** Checkout da Kiwify (NEXT_PUBLIC_CHECKOUT na Vercel). Vazio = os botões levam para o bloco de preço. */
export const checkout = process.env.NEXT_PUBLIC_CHECKOUT ?? '';

export const preco = 19.9;
export const garantiaDias = 7;
/** Minutos do contador "seu cardápio fica reservado" (0 = sem contador). */
export const reservaMinutos = 15;

export const valorBR = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ','));
export const brl = (n: number) => `R$ ${valorBR(n)}`;

/**
 * Capas reais (página 1 de cada PDF, 640×907), mostradas como e-book 3D pelo componente <Livro>.
 * O cardápio tem uma capa por perfil do quiz: capaCardapio(perfil).
 */
export const capas = {
  receitas: '/img/capas/receitas.webp',
  cardapio: '/img/capas/cardapio-corrida.webp',
  lista: '/img/capas/lista.webp',
  preparo: '/img/capas/preparo.webp',
  congelamento: '/img/capas/congelamento.webp',
  substituicoes: '/img/capas/substituicoes.webp',
  etiquetas: '/img/capas/etiquetas.webp',
  temperos: '/img/capas/temperos.webp',
  freezer: '/img/capas/freezer.webp',
};
/**
 * Capas de e-book feitas para a página (topo, kit da oferta e bônus), 4:5. Fonte: geradas com IA pela equipe.
 * Bônus sem capa nova usam a capa do PDF (capas.*).
 */
export const PROPORCAO_EBOOK = 1402 / 1122;
export const ebooks: Partial<Record<string, string>> = {
  receitas: '/img/ebooks/receitas.webp',
  cardapio: '/img/ebooks/cardapio.webp',
  lista: '/img/ebooks/lista.webp',
  congelamento: '/img/ebooks/congelamento.webp',
  substituicoes: '/img/ebooks/substituicoes.webp',
  etiquetas: '/img/ebooks/etiquetas.webp',
  temperos: '/img/ebooks/temperos.webp',
  freezer: '/img/ebooks/freezer.webp',
};
/** Capa principal "Menu no Freezer" (3:4): fica na frente quando mostramos o kit inteiro. */
export const ebookGeral = '/img/ebooks/geral.webp';
export const PROPORCAO_GERAL = 1448 / 1086;
export const ebookCardapio = (_perfil?: string) => ebooks.cardapio!;
export const capaCardapio = (perfil?: string) => (perfil ? `/img/capas/cardapio-${perfil}.webp` : capas.cardapio);

export type Item = { id: string; titulo: string; desc: string; valor: number; img?: string; itens?: string[] };

export const entregaveis: Item[] = [
  {
    id: 'receitas',
    titulo: '150 Receitas Práticas, Saudáveis e Econômicas para Congelar',
    desc: 'Todas testadas para congelar e continuar gostosas, com proteína e calorias por porção, rendimento, tempo de freezer e como reaquecer.',
    valor: 37,
    img: capas.receitas,
    itens: ['30 de frango', '25 de carne', '20 massas', '25 marmitas', '15 sopas e caldos', '15 acompanhamentos', '10 vegetarianas', '10 tradicionais'],
  },
  {
    id: 'cardapio',
    titulo: 'Meu Cardápio Personalizado de 30 Dias',
    desc: 'Almoço e jantar para o mês inteiro, montados para o seu perfil, com o dia de preparo e o dia de comer cada prato.',
    valor: 47,
    img: capas.cardapio,
  },
  {
    id: 'lista',
    titulo: 'Lista de Compras Inteligente',
    desc: '4 listas semanais + a lista do mês, por seção do mercado. Você compra só o que vai usar, sem desperdício.',
    valor: 27,
    img: capas.lista,
  },
  {
    id: 'preparo',
    titulo: 'Guia de Preparo Otimizado',
    desc: 'A ordem certa para cozinhar várias receitas no mesmo dia, aproveitando panela, forno e ingredientes.',
    valor: 19,
    img: capas.preparo,
  },
  {
    id: 'congelamento',
    titulo: 'Manual do Congelamento Perfeito',
    desc: 'Como congelar, quanto tempo dura, como descongelar e reaquecer para a comida ficar com cara de feita na hora.',
    valor: 17,
    img: capas.congelamento,
  },
];

export const bonus: Item[] = [
  { id: 'substituicoes', titulo: 'Guia de Substituições Econômicas', desc: 'Ingrediente caro, em falta ou que alguém não come? Troque sem errar a receita.', valor: 17, img: capas.substituicoes },
  { id: 'etiquetas', titulo: 'Kit de Etiquetas para Freezer', desc: 'Etiquetas prontas para imprimir: nome do prato, data e validade. Nada de pote misterioso.', valor: 12, img: capas.etiquetas },
  { id: 'temperos', titulo: '20 Temperos e Marinadas Caseiras', desc: 'Temperos prontos para congelar em porções e dar sabor de restaurante em minutos.', valor: 19, img: capas.temperos },
  { id: 'freezer', titulo: 'Guia do Freezer Organizado', desc: 'Como arrumar o freezer, mesmo pequeno, para caber o mês e achar tudo rápido.', valor: 15, img: capas.freezer },
];

export const valorTotal = [...entregaveis, ...bonus].reduce((s, i) => s + i.valor, 0);

/**
 * Depoimentos. Use prints reais (depoimentosPrints) assim que existirem.
 * Aviso "Depoimentos ilustrativos": desligado por padrão (NEXT_PUBLIC_DEPOIMENTOS_AVISO=1 liga).
 */
/**
 * Nota média das avaliações, mostrada no topo da página de entrada. Só aparece quando preenchida
 * com números reais (ex.: avaliações da Kiwify ou de uma pesquisa com clientes).
 * Vercel: NEXT_PUBLIC_AVALIACAO_NOTA=4.9 e NEXT_PUBLIC_AVALIACAO_TOTAL=1493
 */
// EXEMPLO (pré-lançamento): 4,9 e 1.493 são provisórios. Trocar por números reais ou zerar antes de rodar anúncios.
export const avaliacao = {
  nota: Number(process.env.NEXT_PUBLIC_AVALIACAO_NOTA || 4.9),
  total: Number(process.env.NEXT_PUBLIC_AVALIACAO_TOTAL || 1493),
};
export const depoimentosAviso = process.env.NEXT_PUBLIC_DEPOIMENTOS_AVISO === '1';
// EXEMPLO (pré-lançamento): depoimentos escritos da página de entrada. Trocar pelos de clientes reais antes de rodar anúncios.
// Nomes e assuntos diferentes dos prints (depoimentosPrints), para não repetir.
export const depoimentos: { nome: string; info: string; txt: string; foto?: string }[] = [
  { nome: 'Luciana P.', info: 'enfermeira, plantão de 12 h', txt: 'Chego do plantão sem energia nenhuma. Agora é só abrir o freezer: em 10 minutos tem comida de verdade no prato, sem pão com ovo de novo.' },
  { nome: 'Simone T.', info: 'mãe de gêmeos', txt: 'Cozinho num sábado de manhã e a semana inteira está resolvida, inclusive a marmita da escola. Achei que ia ser trabalhoso e foi o contrário.' },
  { nome: 'Bianca L.', info: 'trabalha em home office', txt: 'Parei de perder o horário do almoço pensando no que fazer. O cardápio já diz o prato do dia e eu só esquento entre uma reunião e outra.' },
  { nome: 'Vanessa C.', info: 'cozinha para os pais idosos', txt: 'As receitas são simples, com pouco sal e tempero caseiro. Deixo tudo porcionado e etiquetado na casa da minha mãe e fico tranquila.' },
  { nome: 'Gabriela N.', info: 'treina 5x por semana', txt: 'Monto as marmitas da semana com as receitas de frango e carne e não saio mais da dieta por falta de opção. E não enjoa, porque varia muito.' },
];
/** Prints reais de depoimentos (carrossel). Ex.: { img: '/img/depoimentos/1.webp', w: 1080, h: 1600 } */
export const depoimentosPrints: { img: string; w: number; h: number }[] = [
  { img: '/img/depoimentos/2.webp', w: 768, h: 1366 },
  { img: '/img/depoimentos/9.webp', w: 768, h: 1112 },
  { img: '/img/depoimentos/3.webp', w: 768, h: 1021 },
  { img: '/img/depoimentos/7.webp', w: 768, h: 1366 },
  { img: '/img/depoimentos/5.webp', w: 768, h: 1191 },
  { img: '/img/depoimentos/4.webp', w: 768, h: 1021 },
  { img: '/img/depoimentos/8.webp', w: 768, h: 842 },
];

/** Números de prova social. Vazio = não aparece. Coloque só números reais. */
export const prova = { pessoas: '', nota: '' };

export const faq: { p: string; r: string }[] = [
  { p: 'Como recebo o material?', r: 'Logo depois da confirmação do pagamento você recebe um e-mail com o seu cardápio personalizado, as 150 receitas, os guias e os bônus. Tudo em PDF, para abrir no celular, no computador ou imprimir. O acesso é imediato e vale para sempre.' },
  { p: 'Não tenho tempo. Vou conseguir seguir?', r: 'Foi feito justamente para quem não tem tempo. Você cozinha em poucos dias do mês, seguindo o Guia de Preparo Otimizado, e nos outros dias só tira do freezer e esquenta.' },
  { p: 'Não sei cozinhar muito bem. É para mim?', r: 'Sim. As receitas são simples, com passo a passo, ingredientes de mercado comum e sem técnica complicada. Cada receita tem o modo de preparo explicado e o tempo de freezer.' },
  { p: 'Comida congelada fica gostosa mesmo?', r: 'Fica, quando é feita para congelar. Todas as receitas foram escolhidas por isso e o Manual do Congelamento Perfeito mostra o ponto de cozimento, a embalagem e o jeito certo de reaquecer para manter textura e sabor.' },
  { p: 'Meu freezer é pequeno. Funciona?', r: 'Funciona. O plano usa porções planas e empilháveis e o Guia do Freezer Organizado mostra como dividir o mês em etapas para caber em congelador de geladeira comum.' },
  { p: 'Moro sozinha. Serve para mim?', r: 'Serve, e é onde mais se economiza: você para de jogar comida fora. O cardápio para 1 ou 2 pessoas usa porções individuais e receitas que não sobram.' },
  { p: 'Minha família é exigente. E se não gostarem?', r: 'O cardápio é de comida caseira brasileira, aquela que todo mundo já come: frango, carne de panela, escondidinho, lasanha, sopas. E com o Guia de Substituições você troca o que alguém não gosta sem perder a receita.' },
  { p: 'Vou enjoar de comer sempre a mesma coisa?', r: 'Não. São 30 dias de cardápio com variedade de proteínas e preparos, e você tem 150 receitas para trocar qualquer prato quando quiser.' },
  { p: 'Quanto tempo a comida dura no freezer?', r: 'Cada receita informa o tempo de freezer. A maioria dura de 1 a 3 meses. O Kit de Etiquetas ajuda a marcar a data e saber o que usar primeiro.' },
  { p: 'O cardápio é rígido? Posso trocar os dias?', r: 'Pode. O cardápio é um guia, não uma regra: dá para trocar a ordem dos dias, repetir um prato que a família amou ou trocar por outra receita do livro.' },
  { p: 'Serve para quem quer emagrecer?', r: 'Serve. Cada uma das 150 receitas mostra quantos gramas de proteína e quantas calorias tem a porção, e a comida vai para o freezer já porcionada. Assim você come comida de verdade, na quantidade certa, sem passar fome e sem depender do delivery na hora da fome. Não é uma dieta restritiva e não substitui o acompanhamento individual de um nutricionista ou médico.' },
  { p: 'Dá para usar se eu treino e preciso de proteína?', r: 'Dá. As receitas trazem a proteína por porção calculada a partir dos ingredientes, então fica fácil montar o dia para bater a sua meta com comida, sem depender de suplemento.' },
  { p: 'Tem mensalidade?', r: `Não. É pagamento único de ${brl(preco)}, sem mensalidade e sem renovação automática. O acesso é para sempre.` },
  { p: 'E se eu não gostar?', r: `Você tem ${garantiaDias} dias de garantia. Se achar que não é para você, pede o reembolso dentro desse prazo e recebe 100% do valor de volta, sem perguntas.` },
];

/**
 * Especialista (personagem da marca). Fotos em /public/img/chef/ (prompts em docs/PROMPTS-IMAGENS.md).
 * PILOTO: apresentada como nutricionista (mockup). Trocar nome, foto, registro e história pela nutricionista real antes de escalar.
 * Foto vazia = a página mostra as iniciais no lugar (nada quebra).
 */
export const chef = {
  nome: 'Chef Ju',
  completo: 'Juliana Prado',
  papel: 'Nutricionista e criadora do Método do Cardápio Sob Medida',
  curto: 'Nutricionista e mãe de 2 · perdeu 14 kg com o próprio método',
  foto: '/img/chef/retrato.webp', // retrato 1:1 (avatar)
  destaque: '/img/chef/destaque.webp', // vertical 4:5, na cozinha com os potes
  capa: '/img/chef/livro.webp', // vertical 4:5, com o caderno de receitas (início do funil)
  citacao: 'Dieta não falha por falta de força de vontade. Falha quando não tem comida certa pronta na hora da fome.',
  /** três números de autoridade, mostrados como selos na seção da Chef */
  marcos: [
    ['14 kg', 'a menos, sem passar fome'],
    ['12 anos', 'de consultório'],
    ['150', 'receitas testadas no freezer'],
  ] as [string, string][],
  historia: [
    'Eu sei o que é furar a dieta sabendo tudo de nutrição. Depois da segunda gravidez, **fiquei 14 kg acima do meu peso**. Passava o dia montando plano alimentar para paciente e, à noite, jantava pão, bolacha ou o que tivesse, porque chegava em casa sem energia nenhuma para cozinhar.',
    'No consultório, a cena se repetia: a paciente saía com o plano perfeito e na quarta-feira já tinha furado. Não era falta de força de vontade. Era **chegar às 19h cansada, com fome e sem nada pronto**. Nessa hora o delivery e o lanche sempre ganham.',
    'Então mudei a estratégia, primeiro comigo. Passei a cozinhar uma vez por semana e congelar **porções certas, com proteína em todas as refeições**. Errei muito no começo, com arroz empapado e molho que talhava, até acertar receita por receita: o que congela bem, quanto tempo dura e como reaquecer sem perder o sabor.',
    'Em alguns meses voltei ao meu peso, comendo comida de verdade e sem passar fome. Levei o método para as pacientes e assim nasceu o **Método do Cardápio Sob Medida**: 150 receitas com proteína e calorias calculadas, num plano montado para a rotina de cada casa.',
    'Hoje minha regra é simples: na hora da fome, a comida certa já tem que estar pronta. **É isso que eu quero para você.**',
  ],
};

/** Fotos de comida (prompts em docs/PROMPTS-IMAGENS.md). Vazio = a seção aparece sem foto. */
export const fotos = {
  freezer: '/img/fotos/freezer.webp', // freezer organizado com potes etiquetados (16:10)
  marmitas: '/img/fotos/marmitas.webp', // marmitas montadas na bancada (16:10)
};
