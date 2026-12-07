// Documentos extras do build (além do livro).
import { CSS_LIVRO } from './livro.mjs';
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
