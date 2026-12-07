// Os 4 bônus: Substituições, Etiquetas, 20 Temperos e Marinadas, Freezer Organizado.
import { C, CAT, cabeca, callout, chefDiz, esc, img, lista, md, pagina, passos, tabela } from './base.mjs';
import { capaLivro } from './livro.mjs';
import { porId } from './receitas/index.mjs';

const N = (id) => porId[id].num;
const caixa = (cor, titulo, corpo) => `<div class="box ${cor}"><h3 style="margin-bottom:1.4mm">${titulo}</h3>${corpo}</div>`;
const fim = (titulo, texto, n, foto = 'chef-destaque.webp') =>
  pagina(`<img class="foto" src="${img(foto)}" style="height:96mm;object-position:center 22%"/>
    <div><p class="eb">Menu no Freezer</p><h1 style="margin-top:1.2mm">${titulo}</h1></div>
    ${chefDiz('Com carinho, Ju', texto)}`, { n });

/* ====================================================================== BÔNUS 1 · SUBSTITUIÇÕES */

export function substituicoes() {
  const p = [];
  let n = 1;
  p.push(capaLivro({ titulo: 'Guia de<br>Substituições<br>[Econômicas]', sub: 'Faltou um ingrediente, está caro ou alguém em casa não pode comer? Troque sem errar a receita.', foto: 'cap/cap-sopas.jpg', faixa: 'Bônus 1', selo: ['B1', 'BÔNUS'], kicker: 'faltou? tem troca', cor: '#6FA35A', itens: [['troca', 'Trocas que dão certo'], ['carrinho', 'Opções mais baratas'], ['check', 'Para cada restrição']] }));
  n++;

  p.push(pagina(`
    ${cabeca('Como usar', 'Uma troca certa não muda a receita', 'Cada tabela diz o que usar no lugar, em que quantidade e o que muda no resultado. Quando a troca pede um ajuste no preparo, ele aparece em destaque.')}
    <div class="g2">
      ${caixa('b-teal', 'Para economizar', lista(['Cortes de carne mais baratos (pág. 3)', 'Legumes da estação (pág. 4)', 'Ingredientes caros de receita (pág. 5)'], 'pt'))}
      ${caixa('b-lar', 'Para restrições', lista(['Sem lactose (pág. 6)', 'Sem carne vermelha e sem porco (pág. 7)', 'Sem glúten e sem ovo (pág. 8)', 'Sem pimenta e cebola “escondida” (pág. 8)'], 'pt'))}
    </div>
    ${callout('dica', 'Nas receitas do livro', 'Cada uma das 150 receitas já traz, no rodapé, as trocas específicas dela. Este guia é a lista completa, para você adaptar qualquer receita.')}
    ${callout('segredo', 'A regra de ouro', 'Troque **um ingrediente por vez**. Se gostou do resultado, anote no livro e faça sempre assim.')}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Carnes e frango', 'Mesma receita, corte mais barato')}
    ${tabela(['Em vez de', 'Use', 'Ajuste'], [
      ['Filé mignon, alcatra (strogonoff, iscas)', '**Patinho** ou **coxão mole**', 'Corte em tiras finas, contra a fibra'],
      ['Picanha, maminha (assados)', '**Fraldinha** ou **acém**', 'Cozimento lento: panela ou pressão'],
      ['Músculo (ensopados)', '**Acém** ou **paleta**', 'Mesmo tempo de pressão'],
      ['Carne moída de patinho', '**Acém moído** ou meio a meio', 'Escorra a gordura depois de dourar'],
      ['Peito de frango', '**Sobrecoxa sem osso**', 'Mais suculenta; +5 min de cozimento'],
      ['Frango em pedaços com osso', '**Coxa e sobrecoxa** em bandeja', 'Mesmo tempo'],
      ['Filé de peixe nobre', '**Tilápia**, **merluza** ou **pescada**', 'Mesmo tempo'],
      ['Bacon', '**Paio** ou **calabresa** picados', 'Menos gordura para refogar'],
      ['Carne seca', '**Carne de sol** ou **acém** com 1 col. de sal a mais', 'Sem dessalgar'],
    ])}
    ${callout('dica', 'Compre a peça e moa no açougue', 'Peça a carne em peça e mande moer na hora: sai mais barato que a bandeja pronta e você sabe que corte está levando.')}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Hortifrúti', 'Troque pelo que está na época', 'Legume da estação é mais barato e mais saboroso. Estas trocas funcionam nas receitas do livro sem mudar o tempo de preparo.')}
    ${tabela(['Em vez de', 'Use', 'Em quê'], [
      ['Abobrinha', '**Chuchu** ou **berinjela**', 'refogados, lasanhas, sopas'],
      ['Brócolis', '**Couve-flor**, **vagem** ou **couve**', 'cremosos, arroz, marmitas'],
      ['Abóbora cabotiá', '**Abóbora moranga** ou **cenoura**', 'purês e sopas'],
      ['Mandioquinha', '**Batata** ou **mandioca**', 'purês, sopas, escondidinhos'],
      ['Batata-doce', '**Abóbora** ou **batata comum**', 'marmitas e purês'],
      ['Espinafre', '**Couve** ou **folhas de beterraba**', 'recheios e cremes'],
      ['Pimentão vermelho', '**Pimentão verde** + 1 col. de colorau', 'molhos e refogados'],
      ['Tomate fresco (molho)', '**Tomate pelado em lata**: 1 lata ≈ 5 tomates', 'molhos e ensopados'],
      ['Alho-poró', '**Cebola** + 1 col. de cebolinha', 'sopas e recheios'],
    ])}
    <h2>O que costuma estar mais barato</h2>
    <div class="g2">
      ${caixa('b-lar', 'Meses quentes', '<p>Abobrinha, berinjela, pimentão, quiabo, milho verde, tomate, pepino.</p>')}
      ${caixa('b-teal', 'Meses frios', '<p>Brócolis, couve-flor, repolho, couve, cenoura, mandioquinha, beterraba.</p>')}
    </div>
    <p class="small">A safra varia de região para região. Na dúvida, compare o preço por quilo na feira.</p>`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Ingredientes de receita', 'Os caros (e os que faltam na hora)')}
    ${tabela(['Em vez de', 'Use'], [
      ['Creme de leite (200 g)', '**200 ml de leite + 1 col. (sopa) de amido de milho + 1 col. (sopa) de manteiga**, engrossados no fogo'],
      ['Requeijão cremoso', '**Creme de ricota** ou ricota amassada com 3 col. de leite'],
      ['Queijo parmesão (50 g)', '**Queijo meia cura** ou **muçarela** ralados bem finos'],
      ['Leite de coco (200 ml)', '**1/2 xícara de coco ralado sem açúcar batido com 1 xícara de água quente**, coado'],
      ['Vinho tinto (para cozinhar)', '**Caldo de carne + 1 col. (sopa) de vinagre de vinho tinto** para cada xícara'],
      ['Caldo em tablete', '**Caldo caseiro** do Bônus 3 (congelado em cubos)'],
      ['Ervas frescas (1 col. de sopa)', '**Ervas secas: 1 col. (chá)**, ou seja, um terço'],
      ['Pimenta-do-reino moída na hora', 'Pimenta moída comum: use metade'],
      ['Farinha panko', '**Farinha de rosca** ou pão amanhecido batido e torrado'],
      ['Leite (200 ml)', '**2 col. (sopa) cheias de leite em pó + 200 ml de água**'],
      ['Manteiga (para refogar)', '**Óleo** na mesma quantidade'],
      ['Manteiga (em massas e purês)', '**3/4 da quantidade em óleo** ou margarina'],
      ['Fermento biológico seco (10 g)', '**30 g de fermento fresco**'],
    ])}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Sem lactose', 'Cremoso sem leite')}
    ${tabela(['Em vez de', 'Use', 'Fica'], [
      ['Leite', '**Leite sem lactose** ou bebida vegetal sem açúcar (aveia, arroz)', 'Igual'],
      ['Creme de leite', '**Creme de leite sem lactose** ou **leite de coco**', 'Igual / leve sabor de coco'],
      ['Requeijão', '**Requeijão sem lactose** ou purê de batata bem liso com azeite', 'Igual / mais leve'],
      ['Muçarela gratinada', '**Muçarela sem lactose** ou farinha de rosca com azeite e ervas', 'Igual / crocante'],
      ['Parmesão', '**Levedura nutricional** (2 col. para cada 50 g) ou castanha triturada', 'Sabor de queijo'],
      ['Manteiga', '**Azeite** ou óleo', 'Igual'],
      ['Molho branco', 'Bebida vegetal + amido + azeite, com noz-moscada', 'Igual'],
      ['Iogurte natural', '**Iogurte sem lactose** ou leite de coco com gotas de limão', 'Igual'],
    ])}
    ${callout('atencao', 'Lactose não é alergia', 'Quem tem **intolerância à lactose** pode usar os produtos sem lactose. Quem tem **alergia à proteína do leite** não pode: use só as opções vegetais (leite de coco, bebidas vegetais, azeite, levedura).')}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Sem carne vermelha e sem porco', 'Mesma receita, outra proteína')}
    ${tabela(['Em vez de', 'Use', 'Ajuste'], [
      ['Carne moída bovina', '**Frango moído** (peito ou sobrecoxa)', 'Tempere mais: frango é mais suave'],
      ['Carne em cubos (ensopados)', '**Sobrecoxa em cubos**', 'Cozinhe 25 a 30 min, sem pressão'],
      ['Carne de panela', '**Sobrecoxa com osso**', '25 min de pressão no lugar de 45'],
      ['Carne desfiada', '**Frango desfiado**', 'Mesmo preparo'],
      ['Bacon e calabresa', '**Peito de peru defumado** ou **páprica defumada**', '1 col. (chá) de páprica para cada 100 g'],
      ['Linguiça suína', '**Linguiça de frango**', 'Mesmo tempo'],
      ['Costelinha e pernil', '**Sobrecoxa** ou **acém** (se come carne bovina)', 'Mesmo molho'],
      ['Feijoada', '**Sobrecoxa e linguiça de frango** + páprica defumada', 'Mesmo tempo de cozimento'],
    ])}
    ${callout('dica', 'O segredo do sabor defumado', 'Sem bacon e sem calabresa, a receita perde o sabor defumado. Compense com **páprica defumada** e **1 folha de louro** a mais no refogado.')}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Outras restrições', 'Sem glúten, sem ovo, sem pimenta')}
    <h2>Sem glúten</h2>
    ${tabela(['Em vez de', 'Use'], [
      ['Farinha de trigo (engrossar)', '**Amido de milho**: metade da quantidade, dissolvido em água fria'],
      ['Farinha de rosca (empanar)', '**Farinha de milho**, flocos de milho triturados ou farinha de arroz'],
      ['Macarrão comum', '**Macarrão de arroz** ou de milho (cozinhe 2 min a menos)'],
      ['Trigo para quibe', '**Quinoa** cozida'],
      ['Shoyu', '**Shoyu sem glúten** (tamari)'],
    ])}
    <h2>Sem ovo</h2>
    ${tabela(['Para que serve o ovo', 'Use no lugar de 1 ovo'], [
      ['Dar liga (almôndegas, hambúrguer)', '**1 col. (sopa) de farinha de linhaça + 3 col. de água**, 10 min de descanso'],
      ['Empanar', '**Leite com 1 col. de amido** ou maionese fina'],
      ['Massas de liquidificador', '**3 col. (sopa) de purê de batata** ou 1/4 de xícara de iogurte'],
    ])}
    <h2>Sem pimenta e para crianças</h2>
    ${lista(['Tire a pimenta calabresa e a pimenta-do-reino: **o sabor continua com páprica doce e cheiro-verde**.', 'Curry e páprica picante têm versão doce. Prefira as **suaves**.', 'Para quem não gosta de cebola em pedaços: **bata a cebola com o molho** no liquidificador. O sabor fica, a textura some.'], 'pt')}
    ${callout('atencao', 'Alergias', 'Em caso de **doença celíaca** ou alergia, confira o rótulo de todos os ingredientes industrializados (caldos, molhos, embutidos): muitos têm glúten, leite ou ovo escondidos.')}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Medidas', 'Equivalências de cozinha')}
    ${tabela(['Medida', 'Equivale a'], [
      ['1 xícara (chá)', '240 ml'],
      ['1 colher (sopa)', '15 ml'],
      ['1 colher (chá)', '5 ml'],
      ['1 xícara de farinha de trigo', '120 g'],
      ['1 xícara de arroz cru', '190 g'],
      ['1 xícara de açúcar', '180 g'],
      ['1 xícara de feijão cru', '160 g'],
      ['1 cebola média', '≈ 150 g · 1 xícara picada'],
      ['1 dente de alho', '≈ 5 g'],
      ['1 tomate médio', '≈ 120 g'],
      ['1 cenoura média', '≈ 120 g'],
      ['1 batata média', '≈ 150 g'],
      ['1 lata de tomate pelado', '400 g · 5 tomates frescos'],
      ['1 caixinha de creme de leite', '200 g'],
    ], [1])}
    ${callout('dica', 'Cru vira quanto cozido?', 'Arroz e feijão: **1 xícara crua rende cerca de 3 xícaras cozidas**. Carne perde cerca de 1/4 do peso ao cozinhar.')}`, { n: n++ }));

  p.push(fim('Troque sem medo', 'Cozinha de casa é feita com o que tem na geladeira. Use este guia para nunca deixar de cozinhar porque faltou um ingrediente.', n++, 'chef-livro.webp'));
  return p;
}

/* ====================================================================== BÔNUS 2 · ETIQUETAS */

const CORES_ET = [CAT.frango, CAT.carne, CAT.massas, CAT.marmitas, CAT.sopas, CAT.acomp, CAT.veg, CAT.trad];
const etiqueta = (cor, titulo = '', cat = '') => `<div class="et" style="--ac:${cor.cor};--cl:${cor.cl};--tx:${cor.tx}">
  <div class="et-h"><img src="${img('logo-icone.png')}"/><span>${cat || 'Menu no Freezer'}</span></div>
  <div class="et-l et-n">${titulo ? `<b>${esc(titulo)}</b>` : '<span>Prato</span>'}</div>
  <div class="et-g"><div class="et-l"><span>Feito em</span></div><div class="et-l"><span>Comer até</span></div></div>
  <div class="et-g"><div class="et-l"><span>Porções</span></div><div class="et-r"><span><i></i>micro</span><span><i></i>forno</span><span><i></i>panela</span></div></div>
</div>`;

export function etiquetas() {
  const p = [];
  let n = 1;
  p.push(capaLivro({ titulo: 'Kit de<br>Etiquetas<br>para [Freezer]', sub: 'Etiquetas coloridas por tipo de prato, já com os campos certos. Imprima, recorte e cole: você acha tudo no freezer em segundos.', foto: 'chef-destaque.webp', pos: 'center 30%', faixa: 'Bônus 2', selo: ['B2', 'BÔNUS'], kicker: 'imprima, recorte e cole', cor: '#C45A8A', itens: [['etiqueta', 'Cores por tipo de prato'], ['lista', 'Já preenchidas e em branco'], ['pote', 'Inventário do freezer']] }));
  n++;

  p.push(pagina(`
    ${cabeca('Como usar', 'Etiqueta certa, freezer sem mistério', 'Pote sem etiqueta vira “o que é isso?” em duas semanas. Com estas etiquetas, cada pote diz o que é, quando foi feito, até quando comer e como esquentar.')}
    <h2>Para imprimir</h2>
    ${passos(['Imprima as páginas de etiquetas em **papel adesivo A4** (tamanho real: 2 páginas por folha) ou em papel comum.', 'Recorte nas linhas.', 'Papel adesivo: cole no pote **seco e frio**. Papel comum: prenda com fita adesiva larga, que também protege da umidade.', 'Preencha com **caneta permanente** antes de colar.'])}
    <h2>As cores</h2>
    <div class="leg">${CORES_ET.map((c) => `<span><i style="background:${c.cor}"></i>${c.nome}</span>`).join('')}</div>
    ${callout('dica', '“Comer até”', 'Some ao dia do preparo os meses indicados na receita (ícone do floco de neve). Pratos com carne: **2 a 3 meses**. Arroz: **1 a 2 meses**.')}
    ${callout('segredo', 'Truque da fita crepe', 'Sem impressora? Fita crepe e caneta permanente funcionam: escreva nome, data e porções. Use a mesma cor de caneta para o mesmo tipo de prato.')}`, { n: n++ }));

  // etiquetas em branco: 1 página por par de cores
  for (let i = 0; i < CORES_ET.length; i += 2) {
    const [a, b] = [CORES_ET[i], CORES_ET[i + 1]];
    p.push(pagina(`<div class="ets">${Array.from({ length: 5 }, () => etiqueta(a, '', a.nome) + etiqueta(b, '', b.nome)).join('')}</div>`, { n: n++, cls: 'pg-et' }));
  }
  // prontas
  const PRONTAS = [
    [CAT.acomp, 'Arroz branco'], [CAT.acomp, 'Arroz integral'], [CAT.acomp, 'Feijão'], [CAT.acomp, 'Purê de batata'],
    [CAT.acomp, 'Legumes branqueados'], [CAT.acomp, 'Farofa'], [CAT.sopas, 'Caldo caseiro'], [CAT.sopas, 'Molho de tomate'],
    [CAT.frango, 'Frango desfiado'], [CAT.carne, 'Carne moída refogada'], [CAT.massas, 'Lasanha'], [CAT.marmitas, 'Escondidinho'],
    [CAT.sopas, 'Sopa de legumes'], [CAT.sopas, 'Canja'], [CAT.carne, 'Almôndegas'], [CAT.carne, 'Hambúrgueres'],
    [CAT.marmitas, 'Marmita'], [CAT.marmitas, 'Marmita'], [CAT.veg, 'Omelete de forno'], [CAT.massas, 'Torta'],
  ];
  for (let i = 0; i < PRONTAS.length; i += 10) {
    p.push(pagina(`<div class="ets">${PRONTAS.slice(i, i + 10).map(([c, t]) => etiqueta(c, t, c.nome)).join('')}</div>`, { n: n++, cls: 'pg-et' }));
  }
  // inventário
  p.push(pagina(`
    ${cabeca('Para a porta do freezer', 'Inventário do freezer', 'Imprima, prenda na porta com ímã e risque cada pote que sair. Você sabe o que tem sem abrir a porta.')}
    <table class="t inv"><tr><th>Prato</th><th class="num">Potes</th><th>Feito em</th><th>Saída (risque)</th></tr>
    ${Array.from({ length: 16 }, () => '<tr><td></td><td></td><td></td><td>☐ ☐ ☐ ☐ ☐ ☐</td></tr>').join('')}</table>`, { n: n++ }));
  return p;
}

/* ====================================================================== BÔNUS 3 · TEMPEROS */

const TEMPEROS = [
  // [titulo, tipo, rende, freezer, ingredientes[], preparo[], usar]
  ['Caldo Caseiro de Frango', 'Caldo · base de tudo', '2 litros', '3 meses', ['1 kg de carcaça, asas ou pés de frango', '1 cebola cortada ao meio (com casca)', '2 cenouras em pedaços', '1 talo de salsão (opcional)', '3 dentes de alho amassados', '2 folhas de louro e talos de salsinha', '10 grãos de pimenta-do-reino', '3 litros de água fria'],
    ['Coloque tudo na panela com a água **fria** e leve ao fogo.', 'Quando ferver, abaixe o fogo e retire a espuma com uma escumadeira.', 'Cozinhe em fogo baixo, sem tampa, por **2 horas** (pressão: 40 min).', 'Coe, esfrie rápido e leve à geladeira: a gordura endurece em cima e sai fácil.', 'Congele em saquinhos de 500 ml e em forminhas de gelo.'],
    'risoto, sopas, arroz, molhos. **Não leva sal**: tempere a receita final.'],
  ['Caldo de Legumes', 'Caldo · vegetariano', '2 litros', '3 meses', ['2 cebolas', '3 cenouras', '2 talos de salsão ou 1 alho-poró', '1 tomate', '4 dentes de alho', 'Talos de salsinha e 2 folhas de louro', '2,5 litros de água'],
    ['Corte tudo em pedaços grandes e leve ao fogo com a água fria.', 'Cozinhe em fogo baixo, sem tampa, por **50 min**.', 'Coe apertando bem os legumes. Esfrie e congele.'],
    'sopas cremosas, risotos e receitas vegetarianas. Guarde cascas e talos limpos num saco no freezer até juntar o suficiente.'],
  ['Caldo de Carne', 'Caldo · encorpado', '2 litros', '3 meses', ['1 kg de ossos de boi com tutano (peça no açougue)', '1 cebola, 2 cenouras e 1 tomate', '3 dentes de alho', '2 folhas de louro', '3 litros de água'],
    ['Asse os ossos com a cebola e a cenoura a 220 °C por **40 min**, até dourar.', 'Passe tudo para a panela com o tomate, o alho, o louro e a água fria.', 'Cozinhe em fogo baixo por **3 horas** (pressão: 1 h), retirando a espuma.', 'Coe, esfrie, retire a gordura e congele.'],
    'ensopados, molho madeira, sopas de feijão e de mandioca.'],
  ['Refogado Base Congelado', 'Base · economiza 5 min por receita', '≈ 30 cubos', '3 meses', ['1 kg de cebola picada', '1 cabeça de alho picada (≈ 10 dentes)', '1/2 xícara de óleo', '1 colher (chá) de sal'],
    ['Aqueça o óleo e refogue a cebola em fogo médio por **20 a 25 min**, mexendo, até dourar bem.', 'Junte o alho e o sal e refogue mais 2 min.', 'Esfrie e congele em forminhas de gelo. Depois de duro, junte os cubos num saquinho.'],
    '**1 cubo = 1/2 cebola + 1 dente de alho refogados.** Use direto do freezer na panela.'],
  ['Tempero Verde em Cubos', 'Base · ervas sempre frescas', '≈ 24 cubos', '4 meses', ['2 maços de cheiro-verde', '1 maço de coentro (opcional)', '1/2 xícara de azeite ou óleo'],
    ['Lave, **seque muito bem** e pique as ervas.', 'Distribua nas forminhas de gelo até 2/3 da altura.', 'Complete com azeite, congele e passe para um saquinho.'],
    'finalizar sopas, arroz, feijão e molhos. Vai direto do freezer para a panela, já no fim do cozimento.'],
  ['Tempero Baiano Caseiro', 'Tempero seco', '≈ 100 g', 'não precisa de freezer (6 meses no pote)', ['3 col. (sopa) de colorau', '2 col. (sopa) de cominho em pó', '2 col. (sopa) de pimenta-do-reino moída', '2 col. (sopa) de orégano seco', '1 col. (sopa) de cúrcuma', '1 col. (sopa) de páprica doce'],
    ['Misture tudo num pote seco.', 'Guarde bem fechado, longe do fogão.'],
    'feijão, carne moída, frango ensopado, arroz carreteiro. Use 1 col. (chá) para cada 500 g de carne.'],
  ['Tempero Defumado para Churrasco', 'Tempero seco', '≈ 120 g', '6 meses no pote', ['4 col. (sopa) de páprica defumada', '2 col. (sopa) de açúcar mascavo', '1 col. (sopa) de alho em pó', '1 col. (sopa) de cebola em pó', '1 col. (sopa) de sal', '1 col. (chá) de pimenta-do-reino', '1 col. (chá) de cominho'],
    ['Misture tudo, desfazendo os grumos do açúcar.', 'Guarde em pote fechado.'],
    'costelinha, frango assado, hambúrguer, batatas e legumes assados. Esfregue na carne 1 h antes de assar.'],
  ['Sal de Ervas', 'Tempero seco', '≈ 200 g', '6 meses no pote', ['1 xícara de sal grosso', '1 col. (sopa) de alecrim seco', '1 col. (sopa) de tomilho seco', '1 col. (sopa) de orégano', '1 col. (chá) de pimenta-do-reino em grãos', 'raspas de 1 limão (opcional, deixe secar 1 dia)'],
    ['Bata tudo no liquidificador ou processador por 20 s, até o sal ficar médio.', 'Espalhe num prato e deixe secar 1 hora antes de guardar.'],
    'carnes grelhadas, legumes assados, batatas. Substitui o sal comum: já vem temperado.'],
  ['Pasta de Alho', 'Base', '≈ 250 g', '3 meses (ou 2 semanas na geladeira)', ['3 cabeças de alho descascadas', '1/2 xícara de óleo', '1 col. (chá) de sal'],
    ['Bata tudo no liquidificador até virar uma pasta.', 'Guarde em pote na geladeira ou congele em colherinhas sobre papel-manteiga.'],
    '**1 colher (chá) de pasta = 2 dentes de alho.** Use em qualquer refogado.'],
  ['Pesto de Manjericão', 'Molho · congela muito bem', '≈ 1 xícara', '4 meses', ['2 xícaras de folhas de manjericão', '1/2 xícara de azeite', '40 g de parmesão ralado', '1/4 de xícara de castanha-do-pará ou amendoim', '1 dente de alho', 'sal a gosto'],
    ['Bata tudo no liquidificador ou pilão até virar uma pasta.', 'Para congelar, faça **sem o queijo** e junte-o ao descongelar: fica mais fresco.', 'Congele em forminhas de gelo cobertas com um fio de azeite.'],
    'massas, frango ao pesto, sanduíches, legumes. 2 cubos temperam 1 prato de macarrão.'],
  ['Marinada de Limão e Alho', 'Marinada · frango', 'para 1 kg', '3 meses (com a carne)', ['suco de 2 limões', '4 dentes de alho amassados', '2 col. (sopa) de azeite', '1 col. (chá) de sal', '1 col. (chá) de páprica doce', 'cheiro-verde picado'],
    ['Misture tudo e espalhe bem na carne.', 'Congele a carne **crua já marinada**, em saquinho achatado: ela tempera enquanto congela e descongela.'],
    'frango grelhado, assado ou desfiado. Limão em excesso “cozinha” a carne: não passe de 4 h fora do freezer.'],
  ['Marinada de Iogurte e Especiarias', 'Marinada · frango macio', 'para 1 kg', '3 meses (com a carne)', ['1 pote de iogurte natural (170 g)', '2 col. (chá) de páprica', '1 col. (chá) de cominho', '1 col. (chá) de cúrcuma', '1 col. (chá) de gengibre ralado', '2 dentes de alho', 'suco de 1/2 limão e sal'],
    ['Misture tudo e cubra bem a carne.', 'Marine no mínimo 2 h na geladeira ou congele junto.'],
    'frango tandoori, espetinhos, sobrecoxa assada. O iogurte amacia a carne mais que qualquer outra marinada.'],
  ['Marinada Oriental', 'Marinada · shoyu, mel e gengibre', 'para 1 kg', '3 meses (com a carne)', ['1/2 xícara de shoyu', '2 col. (sopa) de mel', '1 col. (sopa) de gengibre ralado', '3 dentes de alho', '1 col. (sopa) de óleo de gergelim ou óleo comum', '1 col. (sopa) de vinagre'],
    ['Misture tudo até o mel dissolver.', 'Marine 30 min a 4 h na geladeira, ou congele junto com a carne.'],
    'frango teriyaki, iscas de carne, lombo, legumes salteados. **Não leva sal**: o shoyu já salga.'],
  ['Marinada de Mostarda e Ervas', 'Marinada · carnes e porco', 'para 1 kg', '3 meses (com a carne)', ['3 col. (sopa) de mostarda', '2 col. (sopa) de azeite', '1 col. (sopa) de mel', '1 col. (chá) de alecrim', '1 col. (chá) de tomilho', '2 dentes de alho e sal'],
    ['Misture tudo e espalhe na carne.', 'Marine 1 a 12 h na geladeira, ou congele junto.'],
    'lombo, bisteca, sobrecoxa, carne de panela. A mostarda forma uma casquinha dourada no forno.'],
  ['Vinha d’Alhos', 'Marinada · clássica brasileira', 'para 1,5 kg', '3 meses (com a carne)', ['1/2 xícara de vinagre de vinho tinto', '1/2 xícara de água', '6 dentes de alho amassados', '1 cebola picada', '2 folhas de louro', '1 col. (chá) de sal', 'pimenta-do-reino e cheiro-verde'],
    ['Misture tudo.', 'Cubra a carne e marine **no mínimo 4 h** (o ideal é de um dia para o outro) na geladeira.'],
    'pernil, costelinha, lombo, frango inteiro. Tira o cheiro forte e amacia o porco.'],
  ['Marinada de Laranja e Alecrim', 'Marinada · cítrica', 'para 1 kg', '3 meses (com a carne)', ['suco de 2 laranjas', 'raspas de 1 laranja', '2 ramos de alecrim', '3 dentes de alho', '2 col. (sopa) de azeite', 'sal e pimenta'],
    ['Misture tudo.', 'Marine 2 a 8 h na geladeira, ou congele junto.'],
    'lombo e frango assados, frango ao molho de laranja. Use o líquido da marinada para regar a carne no forno.'],
  ['Chimichurri', 'Molho · carnes', '≈ 1 xícara', '3 meses', ['1/2 xícara de salsinha picada', '2 col. (sopa) de orégano seco', '3 dentes de alho picados', '1 col. (chá) de pimenta calabresa (opcional)', '1/2 xícara de azeite', '3 col. (sopa) de vinagre de vinho', '1 col. (chá) de sal'],
    ['Misture tudo num pote e deixe descansar 30 min.', 'Congele em forminhas de gelo cobertas com azeite.'],
    'carnes grelhadas, kafta, hambúrguer, legumes assados. Também serve como marinada (1 h).'],
  ['Marinada de Cerveja', 'Marinada · carnes duras', 'para 1,5 kg', '3 meses (com a carne)', ['1 lata de cerveja (350 ml)', '1 cebola em rodelas', '4 dentes de alho', '2 col. (sopa) de molho inglês', '1 col. (sopa) de mostarda', '1 col. (chá) de sal e pimenta'],
    ['Misture tudo.', 'Marine 4 a 12 h na geladeira.', 'Use o líquido para cozinhar a carne: o álcool evapora no cozimento.'],
    'costela, acém, músculo, carne de panela. Amacia e dá cor ao molho.'],
  ['Molho de Tomate Base', 'Molho · o coringa', '≈ 2 litros', '4 meses', ['2 kg de tomates bem maduros (ou 5 latas de pelado)', '2 cebolas picadas', '6 dentes de alho', '1/4 de xícara de azeite', '1 col. (sopa) de açúcar', '1 col. (sopa) de sal', 'manjericão ou orégano'],
    ['Bata os tomates no liquidificador e passe na peneira (opcional, tira sementes e pele).', 'Refogue cebola e alho no azeite por 5 min. Junte os tomates, o açúcar e o sal.', 'Cozinhe em fogo baixo, semitampado, por **40 min**, mexendo de vez em quando.', 'Junte as ervas, esfrie e congele em potes de 500 ml.'],
    'almôndegas, lasanhas, parmegiana, pizza, massas. O açúcar corta a acidez do tomate.'],
  ['Tempero Nordestino de Coentro', 'Base · tempero verde batido', '≈ 1 1/2 xícara', '3 meses', ['1 maço de coentro', '1 maço de cebolinha', '1 pimentão verde', '1 cebola', '6 dentes de alho', '1/4 de xícara de vinagre', '1/4 de xícara de óleo', '1 col. (chá) de sal'],
    ['Bata tudo no liquidificador até ficar uma pasta grossa.', 'Guarde 1 semana na geladeira ou congele em forminhas de gelo.'],
    'baião de dois, feijão-de-corda, moqueca, carne de sol, frango com quiabo. 1 cubo por receita.'],
];

const recTempero = ([t, tipo, rend, fz, ing, prep, usar], i) => `<div class="tp">
  <div class="tp-top"><span class="tp-n">${i + 1}</span><div><p class="eb">${tipo}</p><h2>${t}</h2></div></div>
  <div class="tp-info"><span class="chip k-teal">Rende ${rend}</span><span class="chip k-mel">❄ ${fz}</span></div>
  <div class="tp-cols"><ul class="ing" style="--ac:${C.laranja};--tx:${C.larEsc}">${ing.map((x) => `<li><span>${md(x)}</span></li>`).join('')}</ul>
  <ol class="passos tp-p">${prep.map((x) => `<li><span>${md(x)}</span></li>`).join('')}</ol></div>
  <p class="tp-u"><b>Use em:</b> ${md(usar)}</p></div>`;

export function temperos() {
  const p = [];
  let n = 1;
  p.push(capaLivro({ titulo: '20 Temperos<br>e Marinadas<br>[Caseiras]', sub: 'Caldos, bases, temperos secos e marinadas para congelar em porções. Comida com gosto de casa e sem tablete de caldo.', foto: 'cap/cap-veg.jpg', faixa: 'Bônus 3', selo: ['20', 'RECEITAS'], kicker: 'o segredo do sabor', cor: '#8A5A3B', itens: [['folha', 'Caldos e bases'], ['estrela', 'Temperos secos'], ['floco', 'Porções em cubos']] }));
  n++;
  p.push(pagina(`
    ${cabeca('Antes de começar', 'O sabor da comida congelada vem daqui', 'Um bom caldo e um bom tempero fazem o prato chegar do freezer à mesa com gosto de feito na hora. Faça 2 ou 3 destas receitas num dia de preparo e tenha tempero pronto o mês todo.')}
    <div class="g2">
      ${caixa('b-teal', 'Caldos e bases (1 a 5)', '<p>Caldos caseiros, refogado e ervas em cubos: congelados em forminhas de gelo, vão direto para a panela.</p>')}
      ${caixa('b-lar', 'Temperos secos e pasta de alho (6 a 9)', '<p>Misturas para guardar no pote, prontas para esfregar na carne ou temperar o feijão.</p>')}
      ${caixa('b-mel', 'Molhos (10, 17, 19, 20)', '<p>Pesto, chimichurri, molho de tomate e tempero nordestino: dão personalidade ao prato.</p>')}
      ${caixa('b-suave', 'Marinadas (11 a 16 e 18)', '<p>Congele a carne crua <b>já marinada</b>: ela tempera enquanto congela e descongela.</p>')}
    </div>
    ${callout('segredo', 'Forminha de gelo é a melhor amiga do freezer', 'Congele caldos, molhos e temperos em forminhas e depois junte os cubos num saquinho etiquetado. **1 cubo ≈ 2 colheres (sopa).**')}
    ${callout('dica', 'Ligação com o livro', `O **Risoto de Frango** (receita ${N('risoto-frango')}) e as sopas do livro ficam muito melhores com o **Caldo Caseiro de Frango** (receita 1 deste bônus).`)}`, { n: n++ }));
  for (let i = 0; i < TEMPEROS.length; i += 2) {
    p.push(pagina(`${recTempero(TEMPEROS[i], i)}<div class="sep"></div>${TEMPEROS[i + 1] ? recTempero(TEMPEROS[i + 1], i + 1) : ''}`, { n: n++, cls: 'pg-tp' }));
  }
  p.push(fim('Tempero de casa', 'Tempero pronto no freezer é o atalho mais gostoso da cozinha. Escolha 2 receitas para começar e vá testando as outras ao longo do mês.', n++, 'chef-livro.webp'));
  return p;
}

/* ====================================================================== BÔNUS 4 · FREEZER ORGANIZADO */

export function freezerOrganizado() {
  const p = [];
  let n = 1;
  p.push(capaLivro({ titulo: 'Guia do<br>Freezer<br>[Organizado]', sub: 'Arrume o freezer para caber o mês inteiro, achar tudo em segundos e nunca mais jogar comida esquecida fora.', foto: 'marmitas.webp', faixa: 'Bônus 4', selo: ['B4', 'BÔNUS'], kicker: 'tudo à vista, nada perdido', cor: C.teal, itens: [['pote', 'Mapa por gavetas'], ['etiqueta', 'Sistema de cores'], ['calendario', 'Primeiro que entra, sai']] }));
  n++;

  p.push(pagina(`
    ${cabeca('O começo', 'Esvazie, limpe e comece do zero', 'Uma vez por mês, antes do primeiro dia de preparo, faça esta arrumação. Leva 30 minutos e muda o mês inteiro.')}
    ${passos(['**Tire tudo** e coloque numa caixa térmica ou numa bacia com gelo.', '**Jogue fora** o que estiver sem etiqueta há mais de 3 meses, com queimadura do freezer ou cheiro estranho.', '**Degele** se a camada de gelo passar de 0,5 cm (gelo demais faz o freezer gastar mais energia e esfriar menos).', '**Limpe** com 1 litro de água morna + 1 colher (sopa) de bicarbonato. Seque bem.', '**Volte com tudo** na ordem das zonas da próxima página, o que vence antes na frente.'])}
    ${callout('atencao', 'Degelo rápido e seguro', 'Desligue, deixe a porta aberta e coloque uma panela de água quente dentro, com um pano embaixo. Nunca use faca para tirar o gelo: fura a serpentina.')}
    ${chefDiz('Da Ju', 'Eu faço essa arrumação no sábado e o primeiro preparo do mês no domingo. O freezer limpo e vazio dá vontade de encher.')}`, { n: n++ }));

  const zona = (cor, t, d) => `<div class="zn" style="background:${cor}"><b>${t}</b><span>${d}</span></div>`;
  p.push(pagina(`
    ${cabeca('As zonas', 'Cada coisa no seu lugar', 'Separe o freezer em zonas fixas. Toda a família aprende rápido onde fica cada coisa.')}
    <div class="frz">
      <div class="frz-cx">
        ${zona(CAT.marmitas.cor, 'Pratos da semana', 'na frente e no alto: o que vai sair primeiro')}
        ${zona(CAT.sopas.cor, 'Sopas e caldos', 'saquinhos em pé, como livros')}
        ${zona(CAT.acomp.cor, 'Bases', 'arroz, feijão, purês, legumes')}
        ${zona(CAT.carne.cor, 'Carnes cruas', 'embaixo, longe dos prontos')}
        ${zona(CAT.massas.cor, 'Reserva', 'semanas seguintes, temperos, pães')}
      </div>
      <div class="frz-tx">
        <h3>Por que assim?</h3>
        ${lista(['**Pratos da semana à mão:** você pega sem tirar nada do lugar.', '**Carne crua embaixo:** se vazar, não pinga nos pratos prontos.', '**Saquinhos em pé:** você vê todos os nomes de uma vez.', '**Reserva no fundo:** as semanas 2, 3 e 4 esperam a vez delas.'], 'pt')}
      </div>
    </div>
    ${callout('dica', 'Cestos e caixas', 'Caixas plásticas abertas (tipo organizador) funcionam como gavetas: cada zona numa caixa. Puxou, achou.')}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Por tamanho de freezer', 'O seu freezer comporta o mês?')}
    ${tabela(['Freezer', 'Cabe de uma vez', 'Como organizar'], [
      ['**Congelador de geladeira simples** (≈ 30 a 50 L)', '1 semana de pratos + bases', 'Preparo em 2 sessões por semana. Só saquinhos achatados.'],
      ['**Geladeira duplex** (≈ 70 a 120 L)', '1 a 2 semanas', 'Uma prateleira por zona. Prepare a semana seguinte quando abrir espaço.'],
      ['**Freezer vertical ou horizontal** (150 L ou mais)', 'O mês inteiro', 'Uma gaveta ou cesto por semana, com etiqueta na frente.'],
    ])}
    <h2>Quanto ocupa uma semana do cardápio</h2>
    <div class="g3">
      <div class="stat"><div class="v">14</div><div class="k">potes ou saquinhos de pratos</div></div>
      <div class="stat"><div class="v">6 a 10</div><div class="k">porções de bases (arroz, feijão)</div></div>
      <div class="stat"><div class="v">≈ 20 L</div><div class="k">de espaço, bem arrumado</div></div>
    </div>
    ${callout('segredo', 'Achatar ganha espaço', 'Um saquinho de 1 litro achatado tem 2 a 3 cm de altura. Dez saquinhos em pé ocupam o espaço de 3 potes. Use pote só para o que precisa manter a forma (lasanha, escondidinho).')}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Primeiro que entra, primeiro que sai', 'A regra que acaba com o desperdício', 'O que foi congelado antes sai antes. Parece óbvio, mas a comida esquecida no fundo do freezer é a maior causa de desperdício.')}
    <div class="fifo"><div class="ff" style="background:${C.teal}"><b>Frente</b><span>vence antes · sai primeiro</span></div><div class="ff-s">→</div><div class="ff" style="background:${C.petCl}"><b>Meio</b><span>próxima semana</span></div><div class="ff-s">→</div><div class="ff" style="background:${C.petroleo}"><b>Fundo</b><span>acabou de entrar</span></div></div>
    ${lista(['Comida nova entra **atrás** ou **embaixo** da que já estava lá.', 'Na etiqueta, a data de **“comer até”** em letras grandes.', 'Uma vez por semana, no dia de preparo, dê uma olhada no inventário (Kit de Etiquetas) e puxe para a frente o que vence antes.'], 'ok')}
    ${callout('ok', 'Inventário na porta', 'O **Kit de Etiquetas** (Bônus 2) traz uma folha de inventário para prender na porta. Risque cada pote que sair: você sabe o que tem sem abrir o freezer.')}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Hábitos', 'Para o freezer render mais')}
    <div class="g2">
      ${caixa('b-suave', '✓ Faça', lista(['Mantenha o freezer em **−18 °C**', 'Deixe **cheio**: segura melhor o frio (garrafas de água ocupam o espaço vazio)', 'Esfrie a comida **antes** de congelar', 'Abra a porta sabendo o que vai pegar', 'Confira a borracha da porta: uma folha de papel presa na porta não pode sair fácil'], 'ok'))}
      ${caixa('b-alerta', '✗ Evite', lista(['Colocar panela quente dentro', 'Encostar potes no fundo (atrapalha a circulação do frio)', 'Abrir a porta muitas vezes no dia', 'Congelar comida que já estava no limite', 'Guardar sem etiqueta “só dessa vez”'], 'pt'))}
    </div>
    ${tabela(['Rotina', 'Quando'], [
      ['Puxar para a frente o que vence antes', 'Toda semana'],
      ['Conferir o inventário da porta', 'No dia de preparo'],
      ['Arrumação completa e limpeza', 'Uma vez por mês'],
      ['Degelo (freezer sem frost free)', 'Quando o gelo passar de 0,5 cm'],
    ])}`, { n: n++ }));

  p.push(fim('Freezer em ordem, cabeça leve', 'Um freezer organizado é um cardápio que se cumpre sozinho. Faça a primeira arrumação hoje e sinta a diferença já na primeira semana.', n++));
  return p;
}

export const CSS_BONUS = /* css */ `
.pg-et .in{inset:9mm 9mm 13mm}
.ets{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(5,1fr);gap:2.6mm;flex:1}
.et{border:.5mm dashed ${C.cremeEsc};border-radius:3mm;padding:2mm 2.4mm;display:flex;flex-direction:column;gap:1.3mm;background:#fff;position:relative;overflow:hidden}
.et::before{content:'';position:absolute;left:0;top:0;bottom:0;width:1.6mm;background:var(--ac)}
.et-h{display:flex;align-items:center;gap:1.4mm;font-weight:900;font-size:6.2pt;letter-spacing:.12em;text-transform:uppercase;color:var(--tx);background:var(--cl);margin:-2mm -2.4mm 0 -.8mm;padding:1.2mm 2.4mm}
.et-h img{height:3.6mm}
.et-l{border-bottom:.3mm solid ${C.cremeEsc};min-height:6mm;display:flex;align-items:flex-end;padding-bottom:.5mm;font-size:6pt;color:${C.petroleo}80;font-weight:800;letter-spacing:.06em;text-transform:uppercase}
.et-n{min-height:8mm}.et-n b{font-size:10.5pt;color:${C.petroleo};letter-spacing:0;text-transform:none;font-weight:900}
.et-g{display:grid;grid-template-columns:1fr 1.25fr;gap:2mm}
.et-r{display:flex;align-items:flex-end;justify-content:space-between;gap:1mm;font-size:6.2pt;font-weight:800;color:${C.petroleo}a0;padding-bottom:.8mm}
.et-r span{display:flex;align-items:center;gap:.7mm;white-space:nowrap}
.et-r i{display:inline-block;width:2.6mm;height:2.6mm;border:.3mm solid var(--ac);border-radius:.6mm}
.leg{display:grid;grid-template-columns:1fr 1fr;gap:1.4mm 3mm;font-size:8.2pt;font-weight:800}
.leg span{display:flex;align-items:center;gap:1.6mm}.leg i{width:4mm;height:4mm;border-radius:1.2mm;display:inline-block}
table.inv td{height:8.4mm}
.pg-tp .in{gap:2.4mm}
.tp{display:flex;flex-direction:column;gap:1.6mm;flex:1}
.tp-top{display:flex;gap:2.6mm;align-items:center}
.tp-n{flex-shrink:0;width:9mm;height:9mm;border-radius:2.6mm;background:${C.laranja};color:#fff;display:grid;place-items:center;font-weight:900;font-size:11pt}
.tp h2{font-size:14pt;margin-top:.4mm}
.tp-info{display:flex;gap:1.4mm;flex-wrap:wrap}
.tp-cols{display:grid;grid-template-columns:44% 1fr;gap:3.4mm}
.tp .ing{font-size:8.8pt;gap:1mm}
.tp-p{font-size:8.8pt;gap:1.6mm}
.tp-p li::before{width:4.4mm!important;height:4.4mm!important;font-size:6.6pt!important}
.tp-u{font-size:8.3pt;background:${C.melCl};border-radius:2.4mm;padding:1.6mm 2.4mm;margin-top:auto}
.frz{display:grid;grid-template-columns:52% 1fr;gap:3.4mm;align-items:start}
.frz-cx{border:1.2mm solid ${C.petroleo};border-radius:4mm;padding:2mm;display:flex;flex-direction:column;gap:1.6mm;background:${C.tealCl}}
.zn{border-radius:2.4mm;padding:3mm 3mm;color:#fff;display:flex;flex-direction:column;gap:.3mm}
.zn b{font-size:9.2pt;font-weight:900}.zn span{font-size:7pt;font-weight:700;opacity:.92;line-height:1.3}
.fifo{display:flex;align-items:stretch;gap:1.6mm}
.ff{flex:1;border-radius:3mm;color:#fff;padding:3mm;display:flex;flex-direction:column;gap:.4mm}
.ff b{font-size:10.5pt;font-weight:900}.ff span{font-size:7.2pt;font-weight:700;opacity:.92}
.ff-s{display:grid;place-items:center;font-weight:900;font-size:14pt;color:${C.petroleo}60}
`;
