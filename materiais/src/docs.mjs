// Documentos extras do build (além do livro).
import { CSS_LIVRO } from './livro.mjs';
import { CSS_BONUS, etiquetas, freezerOrganizado, substituicoes, temperos } from './bonus.mjs';
import { CSS_GUIAS, guiaPreparo, manualCongelamento } from './guias.mjs';
import { CSS_PLANO, ORDEM, PLANOS, cardapio, listaCompras } from './plano.mjs';

const semAcento = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '');

export const DOCS = {};
for (const pid of ORDEM) {
  const nome = semAcento(PLANOS[pid].nome);
  DOCS[`cardapio-${pid}`] = [`Cardapio 30 Dias - ${nome}`, () => cardapio(pid), CSS_LIVRO + CSS_PLANO];
  DOCS[`lista-${pid}`] = [`Lista de Compras - ${nome}`, () => listaCompras(pid), CSS_LIVRO + CSS_PLANO];
}

DOCS.preparo = ['Guia de Preparo Otimizado', guiaPreparo, CSS_LIVRO + CSS_GUIAS];
DOCS.congelamento = ['Manual do Congelamento Perfeito', manualCongelamento, CSS_LIVRO + CSS_GUIAS];
DOCS.substituicoes = ['Bonus 1 - Guia de Substituicoes Economicas', substituicoes, CSS_LIVRO + CSS_BONUS];
DOCS.etiquetas = ['Bonus 2 - Kit de Etiquetas para Freezer', etiquetas, CSS_LIVRO + CSS_BONUS];
DOCS.temperos = ['Bonus 3 - 20 Temperos e Marinadas', temperos, CSS_LIVRO + CSS_BONUS];
DOCS.freezer = ['Bonus 4 - Guia do Freezer Organizado', freezerOrganizado, CSS_LIVRO + CSS_BONUS];

// extras (order bumps)
import { livroExtra } from './extras.mjs';
DOCS['x-snacks'] = ['Extra - Snacks e Lanches de Freezer', () => livroExtra('snacks'), CSS_LIVRO];
DOCS['x-sobremesas'] = ['Extra - Sobremesas Express', () => livroExtra('sobremesas'), CSS_LIVRO];
DOCS['x-proteicas'] = ['Extra - Refeicoes Proteicas Express', () => livroExtra('proteicas'), CSS_LIVRO];
