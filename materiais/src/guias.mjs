// Guia de Preparo Otimizado e Manual do Congelamento Perfeito.
import { C, CAT, cabeca, callout, chefDiz, img, lista, md, pagina, passos, tabela } from './base.mjs';
import { capaLivro } from './livro.mjs';
import { porId } from './receitas/index.mjs';

const N = (id) => porId[id].num;

const fim = (titulo, texto, n, foto = 'chef-destaque.webp') =>
  pagina(`<img class="foto" src="${img(foto)}" style="height:96mm;object-position:center 22%"/>
    <div><p class="eb">Menu no Freezer</p><h1 style="margin-top:1.2mm">${titulo}</h1></div>
    ${chefDiz('Com carinho, Ju', texto)}`, { n });

const caixa = (cor, titulo, corpo) => `<div class="box ${cor}"><h3 style="margin-bottom:1.4mm">${titulo}</h3>${corpo}</div>`;

/* ====================================================================== PREPARO */

export function guiaPreparo() {
  const p = [];
  let n = 1;
  p.push(capaLivro({ titulo: 'Guia de Preparo<br>[Otimizado]', sub: 'A ordem certa para cozinhar a semana inteira em uma manhã: o que começa primeiro, o que roda sozinho e como sair da cozinha com tudo congelado.', foto: 'chef-preparo.jpg', pos: 'center 30%', faixa: 'Guia de preparo', selo: ['1', 'MANHÃ'], kicker: 'a semana pronta em poucas horas', cor: C.teal, itens: [['relogio', 'Linha do tempo da manhã'], ['lista', 'Ordem certa das panelas'], ['pote', 'Esfriar e porcionar']] }));
  n++;

  p.push(pagina(`
    ${cabeca('O método', 'Cozinhar em lote não é cozinhar mais. É cozinhar **uma vez**.', 'Quem cozinha todo dia pica cebola 7 vezes, lava a panela 7 vezes e decide o que fazer 7 vezes. No dia de preparo você faz cada coisa uma vez só, para a semana inteira.')}
    <div class="g2">
      <div class="stat"><div class="v">7×</div><div class="k">menos louça e menos decisão</div></div>
      <div class="stat"><div class="v">3 a 5 h</div><div class="k">para 14 refeições da semana</div></div>
    </div>
    <h2>As 4 regras do preparo em lote</h2>
    <ol class="passos">
      <li><span><b>Comece pelo que demora e roda sozinho.</b> Feijão na pressão, carne de panela, sopas: vão para o fogo nos primeiros 30 minutos.</span></li>
      <li><span><b>Pique tudo antes de cozinhar.</b> Toda a cebola, o alho e os legumes da semana, de uma vez. É o maior ganho de tempo do dia.</span></li>
      <li><span><b>Use as 4 estações ao mesmo tempo:</b> pressão, fogão, forno e bancada. Nunca deixe o forno parado esperando.</span></li>
      <li><span><b>Esfrie rápido e congele em até 2 horas.</b> Não é só qualidade: é segurança. Veja a pág. 7.</span></li>
    </ol>
    ${callout('ok', 'O resultado', 'Uma manhã de domingo vira **14 refeições prontas**. Nos dias de semana, sua única tarefa é passar o pote do freezer para a geladeira à noite.')}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Na véspera', 'Deixe o terreno pronto', '20 minutos na noite anterior fazem o dia de preparo render o dobro.')}
    <div class="g2">
      ${caixa('b-teal', 'Checklist da véspera', `<ul class="ck">
        <li><span>Compras feitas, conferidas com a lista da semana</span></li>
        <li><span>Feijão, grão-de-bico e carne seca <b>de molho</b> (na geladeira, se fizer calor)</span></li>
        <li><span>Carne congelada passando para a <b>geladeira</b></span></li>
        <li><span>Freezer arrumado, com espaço livre na frente</span></li>
        <li><span>Potes, saquinhos e etiquetas separados</span></li>
        <li><span>Pia vazia e lava-louça (ou escorredor) livre</span></li>
        <li><span>Receitas da semana marcadas no livro</span></li>
      </ul>`)}
      ${caixa('b-creme', 'Equipamento que faz diferença', lista(['**Panela de pressão** (feijão, carnes duras, grãos)', '**2 assadeiras grandes** (forno cheio e esfriar arroz)', '**Panela grande** de 5 L ou mais (sopas e molhos)', '**Tábua grande e faca afiada**', '**Bacias** para os picados', '**Liquidificador** (molhos, massas, sopas cremosas)', '**Concha e funil** (encher saquinhos de sopa)'], 'pt'))}
    </div>
    ${callout('dica', 'Ainda não tem panela de pressão?', 'Tudo funciona em panela comum. Calcule cerca de 3 vezes o tempo de pressão (feijão: 1 h 30 a 2 h) e comece por ele.')}
    ${callout('atencao', 'Descongelar carne', 'Sempre na **geladeira**, de 12 a 24 h antes. Nunca na pia ou na bancada: a parte de fora esquenta e as bactérias se multiplicam antes de o meio descongelar.')}`, { n: n++ }));

  // linha do tempo
  const LT = [
    ['0:00', C.alerta, 'Ligue tudo', 'Feijão na pressão. Forno preaquecendo. Água fervendo para branquear legumes.'],
    ['0:10', C.laranja, 'Mise en place', 'Pique toda a cebola, alho, cenoura, pimentão e cheiro-verde da semana. Separe em bacias por receita.'],
    ['0:45', CAT.carne.cor, 'Panelas longas', 'Carne de panela, ensopados e sopas no fogo. Tampou, abaixou o fogo, esqueceu.'],
    ['1:15', CAT.massas.cor, 'Forno trabalhando', 'Assados, almôndegas e frangos no forno. Enquanto assa, faça os molhos no fogão.'],
    ['2:00', CAT.marmitas.cor, 'Montagem', 'Lasanhas, escondidinhos, tortas e panquecas. Monte direto nas embalagens de freezer.'],
    ['2:45', CAT.acomp.cor, 'Bases', 'Arroz por último (fica mais soltinho), purês e legumes branqueados.'],
    ['3:15', C.teal, 'Esfriar e porcionar', 'Tudo espalhado em assadeiras ou em banho de gelo. Porcione, tire o ar, etiquete.'],
    ['3:45', C.petroleo, 'Freezer e fim', 'Tudo deitado e achatado no freezer. A cozinha já está quase limpa: você foi lavando no caminho.'],
  ];
  p.push(pagina(`
    ${cabeca('A linha do tempo', 'Um dia de preparo, hora a hora', 'Exemplo para 7 pratos + arroz e feijão. Seu cardápio já traz a ordem certa para cada semana.')}
    <div class="lt">${LT.map(([h, cor, t, d]) => `<div class="lt-i"><div class="lt-h">${h}</div><div class="lt-d" style="background:${cor}"></div><div><b>${t}</b><p>${md(d)}</p></div></div>`).join('')}</div>
    <p class="small">Os horários são de referência. Com prática, a mesma semana sai em 3 horas.</p>`, { n: n++ }));

  // estações
  p.push(pagina(`
    ${cabeca('As 4 estações', 'Faça quatro coisas ao mesmo tempo sem se perder', 'O segredo do preparo rápido é nunca deixar um equipamento parado. Pense na cozinha como quatro estações.')}
    <div class="g2">
      ${caixa('b-alerta', '1 · Pressão', lista(['Feijão, grão-de-bico, lentilha (sem pressão: 20 min)', 'Carnes duras: músculo, acém, costela', 'Mandioca para escondidinho'], 'pt'))}
      ${caixa('b-lar', '2 · Fogão (4 bocas)', lista(['**Boca grande:** sopa ou ensopado (fogo baixo, tampado)', '**Boca média:** molho de tomate base', '**Boca média:** refogados rápidos', '**Boca pequena:** água para branquear'], 'pt'))}
      ${caixa('b-mel', '3 · Forno', lista(['Frango e carnes assadas em assadeira grande', 'Almôndegas e hambúrgueres (sem fritar)', 'Legumes assados na grade de baixo', 'Dois andares ao mesmo tempo: troque de lugar na metade'], 'pt'))}
      ${caixa('b-teal', '4 · Bancada', lista(['Picar e separar os ingredientes', 'Montar lasanhas e escondidinhos', 'Esfriar, porcionar, etiquetar', 'Pia com água e sabão: lave enquanto espera'], 'pt'))}
    </div>
    ${callout('segredo', 'Molho base: faça uma vez, use em 4 pratos', `Um panelão de molho de tomate caseiro (ou o **Molho Bolonhesa Coringa**, receita ${N('bolonhesa')}) serve para almôndegas, lasanha, parmegiana e massas da semana. O mesmo vale para o **Frango Desfiado Temperado** (receita ${N('frango-desfiado-base')}).`)}`, { n: n++ }));

  // mise en place
  p.push(pagina(`
    ${cabeca('Mise en place', 'Pique tudo primeiro', 'Nos restaurantes, ninguém começa a cozinhar antes de tudo estar picado. Em casa, isso corta o tempo do dia de preparo pela metade.')}
    ${tabela(['Ingrediente', 'Como preparar', 'Rende'], [
      ['**Cebola**', 'Pique tudo de uma vez no processador ou na faca. Separe por receita.', '1 média ≈ 1 xícara'],
      ['**Alho**', 'Descasque no pote fechado (sacuda 20 s) e amasse ou processe com 1 fio de óleo.', '1 cabeça ≈ 10 dentes'],
      ['**Cenoura, abóbora, batata**', 'Descasque e corte no tamanho da receita. Batata cortada fica na água até usar.', '—'],
      ['**Cheiro-verde e coentro**', 'Lave, seque bem e pique. O que sobrar congela em cubinhos com azeite.', '1 maço ≈ 1/2 xícara'],
      ['**Pimentão e tomate**', 'Tire sementes e pique. Tomate para molho pode ir inteiro no liquidificador.', '—'],
      ['**Carnes**', 'Corte, tempere e separe tudo de uma vez, numa tábua só para carne crua.', '—'],
    ])}
    <div class="g2">
      ${callout('dica', 'Cebola sem lágrima', 'Cebola gelada (15 min na geladeira) e faca bem afiada soltam menos gás. Processador resolve 2 kg em 2 minutos.')}
      ${callout('atencao', 'Tábua de carne crua', 'Use uma tábua só para carne crua, ou corte os legumes **antes** das carnes. Lave com água quente e detergente depois.')}
    </div>
    ${chefDiz('Truque da Ju', 'Faço um **pote de refogado base** no começo: 1 kg de cebola e 1 cabeça de alho refogados em óleo até dourar. Uso uma colher em cada receita e ganho 5 minutos em cada uma.')}`, { n: n++ }));

  // esfriar
  p.push(pagina(`
    ${cabeca('Segurança', 'Esfrie rápido: a regra das 2 horas', 'Entre 5 °C e 60 °C as bactérias se multiplicam depressa. A comida cozida deve passar por essa faixa rápido: de quente para a geladeira ou o freezer em até 2 horas.')}
    <div class="termo">
      <div class="tm" style="background:${C.alerta}"><b>acima de 60 °C</b><span>quente, seguro</span></div>
      <div class="tm" style="background:${C.laranja}"><b>5 °C a 60 °C</b><span>zona de perigo: máximo 2 h</span></div>
      <div class="tm" style="background:${C.teal}"><b>0 °C a 5 °C</b><span>geladeira</span></div>
      <div class="tm" style="background:${C.petroleo}"><b>−18 °C</b><span>freezer</span></div>
    </div>
    <h2>4 jeitos de esfriar rápido</h2>
    <div class="g2">
      ${caixa('b-teal', 'Espalhe', '<p>Arroz, carne desfiada e legumes em <b>assadeira rasa</b>, em camada fina. Esfria em 15 a 20 minutos.</p>')}
      ${caixa('b-teal', 'Banho de gelo', '<p>Panela de sopa ou molho dentro da pia com água e gelo. <b>Mexa a cada 5 min.</b> Esfria em 20 a 30 minutos.</p>')}
      ${caixa('b-teal', 'Divida', '<p>Porcione em potes ou saquinhos pequenos ainda morno. Porção pequena esfria muito mais rápido que panelão.</p>')}
      ${caixa('b-teal', 'Achate', '<p>Saquinho deitado e achatado (2 a 3 cm) esfria e congela em metade do tempo de um pote alto.</p>')}
    </div>
    ${callout('atencao', 'Nunca', 'Não deixe a panela esfriando na bancada até o dia seguinte. E não coloque panela fervendo dentro do freezer: ela aquece tudo o que está em volta.')}`, { n: n++ }));

  // porcionar
  p.push(pagina(`
    ${cabeca('Porcionar', 'Do tamanho de uma refeição', 'Congele sempre na quantidade que vai comer de uma vez. Pote descongelado não volta para o freezer.')}
    ${tabela(['O quê', 'Por pessoa', 'Pote da família (4)'], [
      ['Prato principal com molho', '250 a 300 g', '1 pote de 1,2 L'],
      ['Arroz', '150 g (≈ 1 xícara)', 'saquinho de 600 g'],
      ['Feijão', '150 ml (1 concha)', 'pote de 600 ml'],
      ['Sopa ou caldo', '350 ml (1 prato fundo)', 'saquinho de 1,4 L'],
      ['Purê', '150 g', 'pote de 600 g'],
      ['Marmita completa', '350 a 400 g no total', '4 marmitas'],
      ['Lasanha e escondidinho', '1 pedaço de 8 × 10 cm', 'travessa de 20 × 30 cm'],
    ], [1, 2])}
    <h2>Como encher o saquinho de sopa sem sujeira</h2>
    ${passos(['Dobre a boca do saquinho para fora e coloque dentro de uma caneca alta.', 'Encha com concha ou funil, deixando 2 cm livres em cima: o líquido aumenta ao congelar.', 'Feche tirando o ar e congele **deitado** numa assadeira. Depois de duro, guarde em pé, como livros.'])}
    ${callout('dica', 'Mora sozinha ou sozinho?', 'Congele em porções de 1. Para o arroz e o feijão, forminhas de muffin de silicone dão porções perfeitas: congele, desenforme e guarde num saco só.')}`, { n: n++ }));

  // limpeza
  p.push(pagina(`
    ${cabeca('Cozinha limpa no final', 'Lave no caminho', 'Ninguém quer terminar 4 horas de cozinha com 4 horas de louça. Estes hábitos deixam a pia quase vazia no fim do preparo.')}
    ${lista(['**Comece com a pia vazia** e a lava-louça (ou escorredor) livre.', '**Bacia de água quente com sabão** ao lado da pia: utensílio usado vai direto para ela.', '**Cada espera é uma lavagem:** a pressão está chiando? Lave a tábua. O forno está assando? Lave as bacias.', '**Uma lixeira na bancada** (pote grande) para cascas: você não vai e volta até o lixo.', '**Reaproveite a panela:** o molho e a carne que vão juntos podem sair da mesma panela.', '**Forre as assadeiras** com papel-manteiga ou alumínio.'])}
    ${callout('ok', 'Resultado', 'Quando o último saquinho entra no freezer, sobram só as panelas grandes para lavar: **15 minutos** e a cozinha está de volta ao normal.')}`, { n: n++ }));

  // duas sessões
  p.push(pagina(`
    ${cabeca('Sem uma manhã livre?', 'Divida o preparo em 2 sessões', 'Freezer pequeno, criança pequena ou semana corrida: dá para fazer o mesmo cardápio em duas etapas mais curtas.')}
    <div class="g2">
      ${caixa('b-lar', 'Sessão 1 · 1h30 a 2h', lista(['Feijão e carnes de panela', 'Molho base', 'Sopas', 'Esfriar e congelar'], 'pt'))}
      ${caixa('b-teal', 'Sessão 2 · 1h30 a 2h', lista(['Assados no forno', 'Montagem de lasanhas e escondidinhos', 'Arroz e purês', 'Porcionar e etiquetar'], 'pt'))}
    </div>
    <h2>Combinações que funcionam</h2>
    ${tabela(['Rotina', 'Sessão 1', 'Sessão 2'], [
      ['Fim de semana', 'Sábado de manhã', 'Domingo de manhã'],
      ['Durante a semana', 'Terça à noite', 'Quinta à noite'],
      ['Freezer pequeno', 'Domingo: pratos dos dias 1 a 4', 'Quarta: pratos dos dias 5 a 7'],
    ])}
    ${callout('dica', 'Freezer pequeno', 'Com congelador de geladeira comum, cozinhe os pratos da semana em 2 vezes, como na última linha. Saquinhos achatados guardados de pé ocupam bem menos espaço que potes.')}
    ${chefDiz('Da Ju para você', 'No começo eu também dividia. Não tem medalha para quem faz tudo num dia só: o que importa é chegar na segunda-feira com o freezer cheio.')}`, { n: n++ }));

  // erros comuns
  p.push(pagina(`
    ${cabeca('Erros comuns', 'O que faz o preparo demorar (e como evitar)')}
    ${tabela(['Erro', 'O que fazer'], [
      ['Começar pelo arroz', 'Arroz é o **último**: fica mais solto e não ocupa boca do fogão por horas.'],
      ['Picar receita por receita', 'Pique **tudo** no começo e separe em bacias.'],
      ['Forno ligado para um prato só', 'Junte os assados: 2 assadeiras por vez, trocando de andar na metade.'],
      ['Cozinhar legumes até o ponto', 'Tire **2 a 3 minutos antes**: terminam de cozinhar ao reaquecer.'],
      ['Molho grosso demais', 'Deixe um pouco mais ralo: ele engrossa no freezer.'],
      ['Esfriar na panela tampada', 'Destampe e espalhe. Panela tampada guarda calor por horas.'],
      ['Esquecer a etiqueta', 'Escreva antes de encher o saquinho, com ele ainda seco.'],
      ['Congelar tudo em pote grande', 'Porção de uma refeição: descongela mais rápido e não sobra.'],
    ])}
    ${callout('ok', 'Na segunda semana já fica mais fácil', 'Você vai saber onde está cada coisa, qual panela usar e quanto tempo cada prato leva. A maioria das pessoas corta 1 hora do preparo a partir da segunda semana.')}`, { n: n++ }));

  p.push(fim('Agora é com você', 'Separe as receitas da Semana 1, coloque uma música e comece pelo feijão. Daqui a algumas horas você fecha o freezer com a semana inteira resolvida.', n++, 'chef-livro.webp'));
  return p;
}

/* ====================================================================== CONGELAMENTO */

export function manualCongelamento() {
  const p = [];
  let n = 1;
  p.push(capaLivro({ titulo: 'Manual do<br>Congelamento<br>[Perfeito]', sub: 'Como congelar, descongelar e reaquecer para a comida sair do freezer com gosto de feita na hora. E com segurança.', foto: 'freezer.webp', faixa: 'Manual do congelamento', selo: ['−18', '°C'], kicker: 'gosto de comida feita na hora', cor: '#4F86B5', itens: [['floco', 'Tabela de tempos no freezer'], ['chama', 'Como reaquecer cada prato'], ['check', 'Regras de segurança']] }));
  n++;

  p.push(pagina(`
    ${cabeca('Como o frio conserva', 'O freezer pausa o tempo. Não volta atrás.', 'A −18 °C as bactérias param de se multiplicar. Elas não morrem: voltam a agir quando a comida descongela. Por isso o freezer conserva a comida como ela entrou: congele **fresco**, nunca o que já está no limite.')}
    <div class="termo">
      <div class="tm" style="background:${C.alerta}"><b>74 °C</b><span>reaquecer até aqui no centro</span></div>
      <div class="tm" style="background:${C.laranja}"><b>5 a 60 °C</b><span>zona de perigo</span></div>
      <div class="tm" style="background:${C.teal}"><b>até 5 °C</b><span>geladeira</span></div>
      <div class="tm" style="background:${C.petroleo}"><b>−18 °C</b><span>freezer</span></div>
    </div>
    <h2>Os 3 inimigos da comida congelada</h2>
    <div class="g3">
      ${caixa('b-creme', 'Ar', '<p>Resseca a superfície e deixa manchas brancas: é a <b>queimadura do freezer</b>. Solução: tirar todo o ar.</p>')}
      ${caixa('b-creme', 'Calor', '<p>Congelar devagar forma cristais grandes que estragam a textura. Solução: porções finas e freezer frio.</p>')}
      ${caixa('b-creme', 'Tempo', '<p>Depois do prazo a comida ainda é segura, mas perde sabor. Solução: etiqueta com data.</p>')}
    </div>
    ${callout('dica', 'Confira a temperatura', 'Um termômetro de freezer custa pouco. Se o seu congelador não chega a −18 °C (muitos de geladeira simples ficam em −12 °C), use **metade** dos prazos deste manual.')}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Embalagens', 'Qual usar para cada coisa')}
    ${tabela(['Embalagem', 'Melhor para', 'Cuidado'], [
      ['**Saquinho tipo zip**', 'Sopas, molhos, feijão, arroz, carnes desfiadas', 'Congele deitado e achatado. Use os próprios para freezer, mais grossos.'],
      ['**Pote plástico com tampa**', 'Pratos com molho, purês, marmitas', 'Sem BPA. Deixe esfriar antes de tampar. Não serve para forno.'],
      ['**Vidro temperado**', 'Do freezer ao micro-ondas e ao forno', 'Deixe 2 cm livres. Não vá do freezer para o forno quente: deixe na geladeira antes.'],
      ['**Marmita de alumínio**', 'Lasanha, escondidinho, torta', 'Vai do freezer direto ao forno. **Nunca no micro-ondas.**'],
      ['**Filme + papel-alumínio**', 'Hambúrgueres, almôndegas, pães', 'Filme encostado na comida e alumínio por fora.'],
    ])}
    <div class="g2">
      ${caixa('b-teal', 'Tirar o ar do saquinho', passos(['Feche o zip deixando 2 cm abertos.', 'Mergulhe o saquinho numa bacia com água, sem molhar a boca: a água empurra o ar para fora.', 'Feche o resto debaixo da água.']))}
      ${caixa('b-lar', 'Congelado sem grudar', '<p>Almôndegas, hambúrgueres, nuggets e pastéis: congele <b>espalhados numa assadeira</b> por 2 horas e só depois junte num saquinho. Você tira quantos quiser.</p>')}
    </div>`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Quanto tempo dura', 'Prazos no freezer a −18 °C', 'Prazos de qualidade (sabor e textura). Mantidos sempre congelados, os alimentos continuam seguros depois disso, mas perdem sabor.')}
    ${tabela(['Alimento', 'Prazo'], [
      ['Carne bovina ou suína crua (bife, peça)', '4 a 6 meses'],
      ['Carne moída crua', '3 a 4 meses'],
      ['Frango cru em pedaços', '6 a 9 meses'],
      ['Peixe cru', '3 a 6 meses'],
      ['Pratos prontos com carne ou frango', '2 a 3 meses'],
      ['Sopas e caldos', '2 a 3 meses'],
      ['Molho de tomate e bolonhesa', '3 a 4 meses'],
      ['Feijão cozido', '3 meses'],
      ['Arroz cozido', '1 a 2 meses'],
      ['Lasanha, escondidinho, tortas', '2 a 3 meses'],
      ['Legumes branqueados', '8 a 12 meses'],
      ['Pão e massas de pizza', '2 a 3 meses'],
      ['Ervas picadas em azeite (cubinhos)', '3 a 4 meses'],
    ], [1])}
    ${callout('ok', 'No livro', 'Cada uma das 150 receitas traz o prazo dela no topo da página (ícone do floco de neve).')}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('O que congela bem (e o que não)', 'Escolha certa, textura certa')}
    <div class="g2">
      ${caixa('b-suave', '✓ Congela muito bem', lista(['Molhos, ensopados e carnes de panela', 'Sopas e caldos', 'Feijão, grão-de-bico e lentilha', 'Arroz (um pouco mais sequinho)', 'Carnes moídas, almôndegas e hambúrgueres', 'Lasanhas, escondidinhos e tortas', 'Purê de batata feito com leite e manteiga', 'Legumes branqueados'], 'ok'))}
      ${caixa('b-alerta', '✗ Congela mal', lista(['Folhas cruas (alface, rúcula)', 'Pepino, tomate cru e rabanete', 'Ovo cozido inteiro (a clara fica borrachuda)', 'Maionese e molhos de ovo cru', 'Batata crua', 'Gelatina', 'Frituras (perdem a crocância)', 'Massa cozida no ponto (amolece)'], 'pt'))}
    </div>
    ${tabela(['Para não errar', 'Faça assim'], [
      ['Batata em ensopado', 'Corte em pedaços médios e cozinhe **al dente**.'],
      ['Massa de lasanha e macarrão de forno', 'Cozinhe 2 min a menos ou use massa pré-cozida crua.'],
      ['Molho com creme de leite', 'Junte o creme de leite **no fim**, com o fogo desligado.'],
      ['Empanados', 'Asse antes de congelar e reaqueça no forno ou na air fryer, nunca no micro-ondas.'],
    ])}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Branquear legumes', 'O choque que mantém cor, sabor e crocância', 'Legume cru congelado fica mole e sem cor. Um mergulho rápido em água fervente desativa as enzimas que estragam o legume dentro do freezer.')}
    ${passos(['Ferva bastante água (5 litros para cada 500 g de legumes).', 'Mergulhe os legumes e conte o tempo da tabela **a partir da volta da fervura**.', 'Escorra e jogue direto numa bacia com **água e gelo**, pelo mesmo tempo.', 'Escorra e seque muito bem num pano limpo.', 'Congele espalhados numa assadeira e depois junte em saquinhos.'])}
    ${tabela(['Legume', 'Tempo na água fervente'], [
      ['Brócolis e couve-flor (floretes)', '3 min'],
      ['Cenoura em rodelas', '2 min'],
      ['Vagem', '3 min'],
      ['Abobrinha em rodelas', '3 min'],
      ['Ervilha fresca', '1 min 30 s'],
      ['Espinafre e couve', '2 min'],
      ['Milho (grãos)', '4 min'],
    ], [1])}
    ${callout('dica', 'Receita pronta', `O **Mix de Legumes Branqueados** (receita ${N('legumes-branqueados')} do livro) já traz as quantidades para a semana.`)}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Descongelar', '3 jeitos seguros (e 1 proibido)')}
    <div class="g3">
      ${caixa('b-teal', '1 · Geladeira', '<p><b>O melhor jeito.</b> Passe do freezer para a geladeira na noite anterior. Porções: 8 a 12 h. Peças grandes: 24 h.</p>')}
      ${caixa('b-teal', '2 · Água fria', '<p>Saquinho bem fechado mergulhado em água fria, <b>trocando a água a cada 30 min</b>. Porção de 500 g: cerca de 1 h. Cozinhe logo.</p>')}
      ${caixa('b-teal', '3 · Micro-ondas', '<p>Função descongelar, virando na metade. Algumas partes começam a cozinhar: <b>aqueça e sirva na hora</b>.</p>')}
    </div>
    ${callout('atencao', 'Proibido: na bancada ou na pia', 'Fora da geladeira, a parte de fora passa horas na zona de perigo (5 a 60 °C) enquanto o meio ainda está congelado.')}
    <h2>Pode ir direto do freezer para o fogo</h2>
    ${lista(['**Sopas, caldos e feijão:** panela tampada, fogo baixo, mexendo de vez em quando', '**Molhos e ensopados:** com 2 colheres de água no fundo da panela', '**Lasanhas e escondidinhos:** forno, coberto com alumínio, com mais tempo (veja a próxima página)', '**Almôndegas, hambúrgueres e empanados:** forno ou air fryer'])}
    <h2>Recongelar: pode ou não?</h2>
    ${tabela(['Situação', 'Pode recongelar?'], [
      ['Carne crua descongelada **na geladeira**', 'Sim, crua, em até 1 a 2 dias (perde um pouco de textura)'],
      ['Carne crua descongelada e depois **cozida**', 'Sim, o prato pronto'],
      ['Prato pronto descongelado na geladeira', 'Melhor não: coma em até 2 dias'],
      ['Qualquer coisa descongelada **fora da geladeira**', '**Não**'],
    ])}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Reaquecer', 'Com gosto de feito agora', 'A regra de segurança: **74 °C no centro** ou molho fervendo. Na prática, quente por igual e soltando vapor no meio.')}
    ${tabela(['Prato', 'Descongelado (geladeira)', 'Direto do freezer'], [
      ['Pratos com molho', 'Panela tampada, fogo baixo, 8 a 10 min', 'Panela com 2 col. de água, 15 a 20 min'],
      ['Sopas e caldos', 'Panela, 5 a 8 min até ferver', 'Panela tampada, 15 a 20 min'],
      ['Arroz', 'Micro-ondas com 1 col. de água, 2 min', 'Micro-ondas com 1 col. de água, 3 a 4 min'],
      ['Feijão', 'Panela, 5 min até ferver', 'Panela tampada, 12 a 15 min'],
      ['Lasanha, escondidinho', 'Forno 200 °C, coberto 20 min + 10 descoberto', 'Forno 200 °C, coberto 50 min + 15 descoberto'],
      ['Empanados, hambúrgueres', 'Air fryer 200 °C, 6 a 8 min', 'Air fryer 200 °C, 10 a 14 min'],
      ['Purê', 'Micro-ondas 3 min, mexendo, + 1 fio de leite', 'Panela, fogo baixo, com leite'],
    ])}
    <div class="g2">
      ${callout('dica', 'No micro-ondas', 'Tampa entreaberta, potência média e **mexa na metade**. Deixe 1 minuto descansando: o calor se espalha.')}
      ${callout('segredo', 'Toque final', 'Cheiro-verde fresco, um fio de azeite ou queijo ralado na hora de servir fazem qualquer prato parecer feito agora.')}
    </div>`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Deu errado?', 'Problemas e soluções')}
    ${tabela(['Problema', 'Por que acontece', 'Como resolver'], [
      ['Manchas brancas e secas', 'Queimadura do freezer: ar em contato', 'Ainda pode comer: corte a parte seca. Da próxima vez, tire todo o ar.'],
      ['Muito gelo dentro do pote', 'Congelou devagar ou abriram muito o freezer', 'Porções menores e achatadas. Não deixe a porta aberta.'],
      ['Molho talhou', 'Creme de leite ou queijo fervido demais', 'Bata com mixer ao reaquecer ou junte 1 col. de amido diluído.'],
      ['Arroz duro ou seco', 'Faltou água ao reaquecer', '1 a 2 colheres de água e tampa no micro-ondas.'],
      ['Purê aguado', 'Batata muito cozida ou purê ralo', 'Reaqueça na panela mexendo até secar e junte manteiga.'],
      ['Massa mole', 'Massa cozida no ponto antes de congelar', 'Cozinhe 2 min a menos da próxima vez.'],
      ['Cheiro de freezer', 'Embalagem mal fechada', 'Potes bem fechados. Um pote aberto de bicarbonato no freezer ajuda.'],
    ])}`, { n: n++ }));

  p.push(pagina(`
    ${cabeca('Imprevistos', 'Faltou energia? Calma.', 'Com a porta fechada, o freezer segura o frio por bastante tempo.')}
    <div class="g2">
      <div class="stat"><div class="v">até 48 h</div><div class="k">freezer cheio, porta fechada</div></div>
      <div class="stat"><div class="v">até 24 h</div><div class="k">freezer pela metade, porta fechada</div></div>
    </div>
    ${tabela(['Quando a energia voltar', 'O que fazer'], [
      ['Ainda tem cristais de gelo ou está gelado como geladeira (até 5 °C)', 'Pode recongelar. Pratos prontos: consuma primeiro.'],
      ['Descongelou e passou mais de 2 h acima de 5 °C', '**Descarte** carnes, pratos prontos, molhos e laticínios.'],
      ['Não sabe quanto tempo ficou desligado', 'Na dúvida, jogue fora.'],
    ])}
    ${callout('dica', 'Truque do copo com moeda', 'Congele um copo de água e coloque uma moeda em cima do gelo. Se um dia a moeda estiver no fundo, o freezer descongelou enquanto você estava fora.')}
    ${callout('ok', 'Freezer cheio segura mais', 'Por isso o Menu no Freezer ajuda até nisso: o freezer cheio de potes conserva o frio melhor que o freezer vazio.')}`, { n: n++ }));

  p.push(fim('Congelou certo, comeu bem', 'Congelar bem é metade da receita. Com estes cuidados, o prato do dia 28 chega à mesa tão bom quanto o do dia 1.', n++));
  return p;
}

export const CSS_GUIAS = /* css */ `
.lt{display:flex;flex-direction:column;gap:0;flex:1;position:relative}
.lt-i{display:grid;grid-template-columns:11mm 4mm 1fr;gap:2.4mm;align-items:start;padding-bottom:2.6mm;position:relative}
.lt-i::after{content:'';position:absolute;left:14.6mm;top:4.4mm;bottom:-.4mm;width:.5mm;background:${C.cremeEsc}}
.lt-i:last-child::after{display:none}
.lt-h{font-weight:900;font-size:10pt;color:${C.petroleo};text-align:right;line-height:1.2}
.lt-d{width:3.6mm;height:3.6mm;border-radius:50%;margin-top:.7mm;box-shadow:0 0 0 .9mm #fff,0 0 0 1.2mm ${C.cremeEsc};position:relative;z-index:1}
.lt-i b{font-size:9.6pt;font-weight:900}
.lt-i p{font-size:8.4pt;line-height:1.42;margin-top:.3mm}
.termo{display:grid;grid-template-columns:repeat(4,1fr);gap:1.4mm}
.termo .tm{border-radius:2.8mm;padding:2.4mm 2.2mm;color:#fff;display:flex;flex-direction:column;gap:.4mm}
.termo .tm b{font-size:10pt;font-weight:900;line-height:1.1}
.termo .tm span{font-size:6.8pt;font-weight:700;line-height:1.25;opacity:.92}
`;
