// Composição aproximada por 100 g (ou 100 ml) do alimento CRU, tabelas TACO 4ª ed. e USDA.
// [kcal, proteína g]. Cortes com osso (costela, costelinha, frango inteiro, asa) já descontam o osso. Itens em unidade ('un') têm um 3º valor: peso médio de 1 unidade em gramas.
// Usado para estimar kcal e proteína POR PORÇÃO de cada receita do livro (soma dos ingredientes ÷ porções).
import { ING } from './ingredientes.mjs';

const N = {
  frango_peito: [119, 21.5], frango_file: [119, 21.5], frango_sobrecoxa: [180, 17.5], frango_moido: [125, 21],
  frango_inteiro: [133, 12.3], frango_asa: [130, 11],
  carne_moida: [190, 20], carne_acem: [180, 20], carne_patinho: [133, 21.7], carne_musculo: [142, 21.6],
  carne_lagarto: [135, 21], carne_costela: [215, 10], carne_seca: [250, 26], costelinha: [156, 11],
  pernil: [190, 20], lombo: [176, 22.6], bacon: [430, 14], linguica: [300, 16], calabresa: [330, 15.5],
  paio: [330, 17], peixe_file: [96, 20], presunto: [130, 14.5],
  cebola: [39, 1.7, 120], cebola_roxa: [40, 1.5, 120], alho: [113, 7, 4], tomate: [15, 1.1, 110],
  tomate_cereja: [20, 1], pimentao: [21, 1.1, 150], cenoura: [34, 1.3, 120], batata: [64, 1.8],
  batata_doce: [77, 1.3], mandioca: [151, 1.1], mandioquinha: [101, 1], abobora: [48, 1.4],
  abobrinha: [19, 1.1, 300], berinjela: [20, 1.2, 300], chuchu: [17, 0.7, 300], brocolis: [25, 3.6],
  couve_flor: [23, 1.9], couve: [27, 2.9, 200], espinafre: [16, 2, 200], repolho: [17, 0.9, 1200],
  vagem: [25, 1.8], quiabo: [30, 1.9], alho_poro: [32, 1.4, 150], salsao: [16, 0.7, 40],
  milho_espiga: [98, 3.2, 150], banana_terra: [128, 1.4, 200], cheiro_verde: [30, 2.5, 40],
  coentro: [30, 2.5, 40], manjericao: [23, 3, 30], hortela: [40, 3.5, 30], gengibre: [80, 1.8],
  limao: [32, 0.9, 30], laranja: [37, 1, 150], abacaxi: [48, 0.9, 1000],
  ovo: [143, 13, 50], leite: [61, 3.2], creme_leite: [221, 2.2], requeijao: [257, 9.6], mucarela: [330, 22.6],
  parmesao: [453, 35.6], queijo_coalho: [313, 29], ricota: [140, 12.6], manteiga: [726, 0.4], iogurte: [61, 4],
  molho_tomate: [38, 1.4], tomate_pelado: [24, 1.2], extrato_tomate: [61, 2.4], ketchup: [112, 1.2],
  mostarda: [80, 4], molho_ingles: [78, 0], shoyu: [61, 3.3], vinagre: [10, 0], oleo: [884, 0],
  azeite: [884, 0], dende: [884, 0], leite_coco: [166, 1], farinha_trigo: [360, 9.8], farinha_rosca: [370, 11],
  farinha_mandioca: [361, 1.6], fuba: [353, 7.2], amido_milho: [361, 0.6], acucar: [387, 0], mel: [309, 0.3],
  aveia: [394, 13.9], amendoim: [567, 26], castanha: [643, 14.5], uva_passa: [299, 3.3], gergelim: [584, 21],
  milho: [80, 2.6], ervilha: [74, 4.6], milho_ervilha: [77, 3.6], azeitona: [137, 0.9], champignon: [25, 2.5],
  atum: [166, 26], sardinha: [208, 24], tortilha: [310, 8.5, 40], vinho_tinto: [85, 0],
  arroz: [358, 7.3], arroz_arborio: [355, 7], arroz_integral: [360, 7.3], feijao_carioca: [329, 20],
  feijao_preto: [324, 21], feijao_branco: [333, 23], feijao_corda: [330, 20], lentilha: [339, 23],
  grao_bico: [355, 21], ervilha_seca: [341, 22], trigo_quibe: [342, 12], quinoa: [368, 14],
  macarrao: [371, 10], aletria: [371, 10], macarrao_pequeno: [371, 10], massa_lasanha: [360, 10],
  massa_yakisoba: [371, 10], conchiglione: [371, 10], pao_frances: [300, 8, 50],
  fermento_bio: [325, 40], paprica: [0, 0], curry: [0, 0],
};

// quantidade da receita → gramas
const gramas = (key, q) => {
  const n = N[key];
  if (!n || !q) return 0;
  return ING[key]?.u === 'un' ? q * (n[2] || 0) : q;
};

export function nutriReceita(r) {
  let kcal = 0, prot = 0;
  const add = (key, q) => {
    const n = N[key];
    if (!n) return;
    const g = gramas(key, q);
    kcal += (g * n[0]) / 100;
    prot += (g * n[1]) / 100;
  };
  for (const i of r.ing) {
    if (Array.isArray(i[1])) i[1].forEach(([k, q]) => add(k, q));
    else if (typeof i[1] === 'string') add(i[1], i[2]);
  }
  const p = r.p || 1;
  return { kcal: Math.round(kcal / p / 10) * 10, prot: Math.round(prot / p) };
}

export const semDados = () => Object.keys(ING).filter((k) => !N[k] && !ING[k].desp);
