/**
 * Arquivos entregues depois da compra.
 * Coloque os PDFs em `public/<PASTA>/` com estes nomes, ou hospede fora (Drive, Vercel Blob…)
 * e preencha `url` de cada arquivo, ou a variável ENTREGA_BASE_URL (pasta com os mesmos nomes).
 *
 * O cardápio e a lista de compras são um arquivo por perfil (`perfil`): a pessoa só recebe o do perfil dela.
 */
import { ORDEM_PERFIS, PERFIS, type PerfilId } from '@/lib/quiz';

export const PASTA = 'm-8f3c1a7e52d94b06';

export type Grupo = 'plano' | 'material' | 'bonus' | 'extra';

export type Arquivo = {
  id: string;
  grupo: Grupo;
  titulo: string;
  desc: string;
  arquivo: string;
  url?: string;
  /** Arquivo de um perfil: só aparece para quem tem esse cardápio. */
  perfil?: PerfilId;
  /** Arquivo de order bump: só abre para quem comprou aquele bump. */
  bump?: string;
};

const porPerfil = (id: string, titulo: string, desc: string, nome: (n: string) => string): Arquivo[] =>
  ORDEM_PERFIS.map((p) => ({ id: `${id}-${p}`, grupo: 'plano' as const, perfil: p, titulo, desc, arquivo: nome(PERFIS[p].nome) }));

const semAcento = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '');

export const ARQUIVOS: Arquivo[] = [
  ...porPerfil('cardapio', 'Meu Cardápio Personalizado de 30 Dias', 'Almoço e jantar do mês, com os dias de preparo.', (n) => `Cardapio 30 Dias - ${semAcento(n)}.pdf`),
  ...porPerfil('lista', 'Lista de Compras Inteligente', '4 listas semanais + lista do mês, por seção do mercado.', (n) => `Lista de Compras - ${semAcento(n)}.pdf`),
  { id: 'receitas', grupo: 'material', titulo: '150 Receitas para Congelar', desc: 'Frango, carne, massas, marmitas, sopas, acompanhamentos, vegetarianas e tradicionais.', arquivo: '150 Receitas para Congelar.pdf' },
  { id: 'preparo', grupo: 'material', titulo: 'Guia de Preparo Otimizado', desc: 'A ordem certa para cozinhar várias receitas no mesmo dia.', arquivo: 'Guia de Preparo Otimizado.pdf' },
  { id: 'congelamento', grupo: 'material', titulo: 'Manual do Congelamento Perfeito', desc: 'Congelar, descongelar e reaquecer do jeito certo.', arquivo: 'Manual do Congelamento Perfeito.pdf' },
  { id: 'substituicoes', grupo: 'bonus', titulo: 'Bônus 1 · Guia de Substituições Econômicas', desc: 'Troque ingredientes sem errar a receita.', arquivo: 'Bonus 1 - Guia de Substituicoes Economicas.pdf' },
  { id: 'etiquetas', grupo: 'bonus', titulo: 'Bônus 2 · Kit de Etiquetas para Freezer', desc: 'Para imprimir.', arquivo: 'Bonus 2 - Kit de Etiquetas para Freezer.pdf' },
  { id: 'temperos', grupo: 'bonus', titulo: 'Bônus 3 · 20 Temperos e Marinadas Caseiras', desc: 'Temperos prontos para congelar em porções.', arquivo: 'Bonus 3 - 20 Temperos e Marinadas.pdf' },
  { id: 'freezer', grupo: 'bonus', titulo: 'Bônus 4 · Guia do Freezer Organizado', desc: 'Arrume o freezer para caber o mês.', arquivo: 'Bonus 4 - Guia do Freezer Organizado.pdf' },
  { id: 'x-snacks', grupo: 'extra', bump: 'snacks', titulo: 'Snacks e Lanches de Freezer', desc: '100 receitas de lanches para congelar (PDF)', arquivo: 'Extra - Snacks e Lanches de Freezer.pdf' },
  { id: 'x-sobremesas', grupo: 'extra', bump: 'sobremesas', titulo: 'Sobremesas Express', desc: '60 sobremesas práticas (PDF)', arquivo: 'Extra - Sobremesas Express.pdf' },
  // A calculadora é um link (planilha ou página). Preencha `url` com o endereço dela.
  { id: 'x-calculadora', grupo: 'extra', bump: 'calculadora', titulo: 'Calculadora Inteligente de Calorias e Macros', desc: 'Abrir a calculadora', arquivo: 'Extra - Calculadora de Calorias e Macros.pdf', url: process.env.CALCULADORA_URL || 'https://claude.ai/artifact/T2c4mgLTczBSHYCSMuJ8gh' },
  { id: 'x-proteicas', grupo: 'extra', bump: 'proteicas', titulo: 'Refeições Proteicas Express', desc: '60 receitas ricas em proteína (PDF)', arquivo: 'Extra - Refeicoes Proteicas Express.pdf' },
];

/**
 * Order bumps (nomes como cadastrados na Kiwify). A Kiwify registra cada bump como uma compra à parte:
 * o site manda o e-mail com o material e repassa a venda para a Utmify.
 * `chaves`: trechos do nome do produto que identificam o bump (sem acento, minúsculas).
 */
export const BUMPS: { id: string; nome: string; chaves: string[] }[] = [
  { id: 'snacks', nome: 'Snacks e Lanches de Freezer', chaves: ['snacks', 'lanches de freezer'] },
  { id: 'sobremesas', nome: 'Sobremesas Express', chaves: ['sobremesas'] },
  { id: 'calculadora', nome: 'Calculadora Inteligente de Calorias e Macros', chaves: ['calculadora', 'macros'] },
  { id: 'proteicas', nome: 'Refeições Proteicas Express', chaves: ['proteicas', 'proteica'] },
];

const norm = (t: string) => semAcento(t).toLowerCase();
export const bumpDoProduto = (nome: string) => BUMPS.find((b) => b.chaves.some((k) => norm(nome).includes(norm(k))));
export const arquivosDoBump = (id: string) => ARQUIVOS.filter((a) => a.bump === id);

/** Este arquivo é do pedido? (bump só para quem comprou; arquivo de perfil só do perfil da pessoa) */
export const podeBaixar = (a: Arquivo, bumps: string[] = [], perfil?: PerfilId) => (!a.bump || bumps.includes(a.bump)) && (!a.perfil || !perfil || a.perfil === perfil);

export const GRUPOS: Record<Grupo, { titulo: string; desc: string }> = {
  plano: { titulo: 'Seu plano personalizado', desc: 'Comece por aqui: veja a Semana 1 e faça a lista de compras.' },
  material: { titulo: 'Receitas e guias', desc: 'Consulte sempre que for cozinhar.' },
  bonus: { titulo: 'Seus 4 bônus', desc: '' },
  extra: { titulo: 'Seus materiais extras', desc: 'Os materiais que você acrescentou na compra.' },
};

export function urlArquivo(a: Arquivo, site: string): string {
  if (a.url) return a.url;
  const base = process.env.ENTREGA_BASE_URL?.replace(/\/$/, '') || `${site}/${PASTA}`;
  return `${base}/${encodeURIComponent(a.arquivo)}`;
}
