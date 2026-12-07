// As 150 receitas. Cada receita:
// { id, nome, o (origem/selo), p (porções), t (min), n (nível), fz (meses no freezer), d (descrição),
//   ing: [ [texto, chave, qtd] | [texto, [[chave, qtd], ...]] | ['# Grupo', '', 0] ],
//   prep: [passos], c (congelar), a (aquecer/servir), dica, tr: { lactose, vermelha, porco, pimenta, cebola, outros }, foto? }
// qtd está na unidade do ING (g, ml ou un). qtd 0 = "a gosto" (vai para a despensa).
import { existsSync, readdirSync } from 'node:fs';
import { ING } from '../ingredientes.mjs';
import frango from './frango.mjs';
import carne from './carne.mjs';

const fontes = { frango, carne };
const opcional = async (nome) => {
  try {
    return (await import(`./${nome}.mjs`)).default;
  } catch (e) {
    if (e.code === 'ERR_MODULE_NOT_FOUND') return [];
    throw e;
  }
};
for (const c of ['massas', 'marmitas', 'sopas', 'acomp', 'veg', 'trad']) fontes[c] = await opcional(c);

export const CAPITULOS = [
  { id: 'frango', titulo: 'Frango', meta: 30, foto: 'cap-frango.jpg', intro: 'A proteína mais versátil e econômica do freezer. Peito para pratos cremosos e grelhados, sobrecoxa para ensopados e assados que nunca ressecam.' },
  { id: 'carne', titulo: 'Carnes', meta: 25, foto: 'cap-carne.jpg', intro: 'Cortes acessíveis que ficam macios no cozimento lento, carne moída em mil versões e alguns porcos para variar a semana.' },
  { id: 'massas', titulo: 'Massas e tortas', meta: 20, foto: 'cap-massas.jpg', intro: 'Lasanhas, nhoques, massas de forno e tortas que vão do freezer direto ao forno, sem descongelar.' },
  { id: 'marmitas', titulo: 'Marmitas completas', meta: 25, foto: 'cap-marmitas.jpg', intro: 'Proteína, carboidrato e legumes na mesma embalagem. Montou, fechou, congelou: o almoço do dia é só esquentar.' },
  { id: 'sopas', titulo: 'Sopas e caldos', meta: 15, foto: 'cap-sopas.jpg', intro: 'Os pratos que melhor congelam. Jantar leve, quente e pronto em 5 minutos.' },
  { id: 'acomp', titulo: 'Acompanhamentos', meta: 15, foto: 'cap-acomp.jpg', intro: 'Arroz soltinho, feijão temperado, purês e legumes que congelam no ponto. A base de todas as refeições do mês.' },
  { id: 'veg', titulo: 'Vegetarianas', meta: 10, foto: 'cap-veg.jpg', intro: 'Pratos sem carne, cheios de sabor e proteína, para variar o cardápio e gastar menos.' },
  { id: 'trad', titulo: 'Tradicionais brasileiras', meta: 10, foto: 'cap-trad.jpg', intro: 'Os clássicos do Brasil adaptados para congelar: feijoada, galinhada, baião de dois, moqueca e outros.' },
];

/** Partes [chave, qtd] de um ingrediente. */
export const partes = (i) => (Array.isArray(i[1]) ? i[1] : i[1] ? [[i[1], i[2] ?? 0]] : []);

// Foto da receita: img/rec/<id>.jpg, quando existir (fotos de banco de imagens livre, Pexels).
const DIR_FOTOS = new URL('../../img/rec/', import.meta.url);
const comFoto = new Set(existsSync(DIR_FOTOS) ? readdirSync(DIR_FOTOS).map((f) => f.replace(/\.jpg$/, '')) : []);

export const RECEITAS = [];
let num = 0;
for (const cap of CAPITULOS) {
  for (const r of fontes[cap.id]) RECEITAS.push({ ...(comFoto.has(r.id) && !r.foto ? { foto: `${r.id}.jpg` } : {}), ...r, cat: cap.id, num: ++num });
}
export const porId = Object.fromEntries(RECEITAS.map((r) => [r.id, r]));

/** Checagens: chaves existentes, ids únicos e ingredientes citados no texto que não entram na conta. */
export function validar() {
  const erros = [];
  const ids = new Set();
  const PALAVRAS = [
    [/\balho\b(?!-poró)/i, ['alho']], [/\bcebolas?\b(?! roxa)/i, ['cebola', 'cebola_roxa']], [/\bgengibre\b/i, ['gengibre']],
    [/cheiro-verde|salsinha/i, ['cheiro_verde', 'coentro']], [/piment[ãõ]o|pimentões/i, ['pimentao']], [/\bcenouras?\b/i, ['cenoura']],
    [/\blim[ãõ]o|limões/i, ['limao']], [/\blaranjas?\b/i, ['laranja']], [/\bovos?\b/i, ['ovo']], [/\btomates?\b(?!-cereja| pelado| seco)/i, ['tomate', 'tomate_pelado', 'molho_tomate', 'extrato_tomate', 'tomate_cereja']],
    [/(?<!ou )\bazeite\b(?! de dendê)/i, ['azeite', 'dende']], [/(?<!ou |couve-)\bmanteiga\b/i, ['manteiga']], [/(?<!ou )\bóleo\b/i, ['oleo']],
    [/\bleite\b(?! de coco)/i, ['leite', 'creme_leite', 'leite_coco']], [/parmesão/i, ['parmesao']], [/muçarela/i, ['mucarela']],
  ];
  for (const r of RECEITAS) {
    if (ids.has(r.id)) erros.push(`id repetido: ${r.id}`);
    ids.add(r.id);
    for (const campo of ['nome', 'p', 't', 'n', 'fz', 'd', 'ing', 'prep', 'c', 'a']) if (r[campo] == null) erros.push(`${r.id}: falta ${campo}`);
    for (const i of r.ing) {
      if (i[0].startsWith('#')) continue;
      const ps = partes(i);
      for (const [ch] of ps) if (!ING[ch]) erros.push(`${r.id}: chave desconhecida "${ch}"`);
      const chaves = ps.map(([c]) => c);
      for (const [re, ok] of PALAVRAS) {
        if (re.test(i[0]) && !ok.some((c) => chaves.includes(c)) && !/a gosto|para (pincelar|untar|empanar)|opcional/i.test(i[0]))
          erros.push(`${r.id}: "${i[0]}" cita ${ok[0]} sem contar`);
      }
    }
  }
  return erros;
}
