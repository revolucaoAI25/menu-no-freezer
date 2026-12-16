'use client';

/** Etapas do funil, na ordem do painel. Só o nome da etapa é enviado (nunca as respostas). */
export const ETAPAS_FUNIL = [
  ['abertura', 'Abriu a página'],
  ['inicio', 'Clicou para começar'],
  ['pessoas', 'P1 · Quantas pessoas'],
  ['objetivo', 'P2 · Objetivo'],
  ['delivery', 'P3 · Delivery'],
  ['economia', 'Viu a economia'],
  ['orcamento', 'P4 · Orçamento'],
  ['estilo', 'P5 · Estilo'],
  ['gosta', 'P6 · O que não pode faltar'],
  ['receitas', 'Viu as receitas'],
  ['evita', 'P7 · Restrições'],
  ['rotina', 'P8 · Rotina'],
  ['cozinha', 'P9 · Na cozinha'],
  ['freezer', 'P10 · Freezer'],
  ['analise', 'Montando o plano'],
  ['plano', 'Viu o resultado e a oferta'],
  ['preco', 'Viu o preço'],
  ['checkout', 'Clicou em comprar'],
] as const;
export type EtapaFunil = (typeof ETAPAS_FUNIL)[number][0];
const VALIDAS = new Set<string>(ETAPAS_FUNIL.map((e) => e[0]));

const SESSAO = 'mnf:sessao';
const FEITAS = 'mnf:etapas';

function sessao(): string {
  try {
    let s = localStorage.getItem(SESSAO);
    if (!s) {
      s = (crypto.randomUUID?.() || `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`).replace(/-/g, '').slice(0, 24);
      localStorage.setItem(SESSAO, s);
    }
    return s;
  } catch {
    return '';
  }
}

/** Registra a etapa uma vez por visitante (o banco também ignora repetição). Nunca atrasa nem quebra o funil. */
export function etapa(e: string) {
  try {
    if (!VALIDAS.has(e)) return;
    const s = sessao();
    if (!s) return;
    const feitas: string[] = JSON.parse(localStorage.getItem(FEITAS) || '[]');
    if (feitas.includes(e)) return;
    feitas.push(e);
    localStorage.setItem(FEITAS, JSON.stringify(feitas));
    let utms: Record<string, string> = {};
    try {
      utms = JSON.parse(localStorage.getItem('mnf:utms') || '{}');
    } catch {
      /* ignore */
    }
    const q = new URLSearchParams(location.search);
    const body = JSON.stringify({
      s,
      e,
      src: q.get('utm_source') || utms.utm_source || null,
      cmp: q.get('utm_campaign') || utms.utm_campaign || null,
      ad: q.get('utm_content') || utms.utm_content || null,
    });
    const blob = new Blob([body], { type: 'application/json' });
    if (!navigator.sendBeacon?.('/api/eventos', blob)) fetch('/api/eventos', { method: 'POST', body, keepalive: true, headers: { 'content-type': 'application/json' } }).catch(() => {});
  } catch {
    /* nunca atrapalha o funil */
  }
}
