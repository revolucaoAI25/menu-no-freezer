// Entrega por e-mail: token de acesso assinado + e-mail via Resend. Só roda no servidor.
import { createHmac, timingSafeEqual } from 'crypto';
import { ARQUIVOS, BUMPS, GRUPOS, arquivosDoBump, podeBaixar, urlArquivo, type Grupo } from '@/config/entrega';
import { marca } from '@/config/oferta';
import { PERFIS, ehPerfil, type PerfilId } from '@/lib/quiz';

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');

const segredo = () => process.env.ENTREGA_SECRET || process.env.ADMIN_PASSWORD || '';

/** e: e-mail · n: nome · o: pedido · b: order bumps · p: perfil do cardápio */
export type Acesso = { e: string; n?: string; o?: string; b?: string[]; p?: PerfilId };

const b64 = (s: string) => Buffer.from(s).toString('base64url');
const assinar = (dados: string) => createHmac('sha256', segredo()).update(dados).digest('base64url').slice(0, 32);

/** Token permanente do comprador. Não expira: o link do e-mail vale sempre. */
export function criarToken(a: Acesso): string {
  if (!segredo()) throw new Error('ENTREGA_SECRET não configurado');
  const d = b64(JSON.stringify(a));
  return `${d}.${assinar(d)}`;
}

export function lerToken(t: string | null | undefined): Acesso | null {
  if (!t || !segredo()) return null;
  const [d, sig] = t.split('.');
  if (!d || !sig) return null;
  const ok = Buffer.from(assinar(d));
  const rec = Buffer.from(sig);
  if (ok.length !== rec.length || !timingSafeEqual(ok, rec)) return null;
  try {
    const a = JSON.parse(Buffer.from(d, 'base64url').toString()) as Acesso;
    if (!a?.e) return null;
    if (a.p && !ehPerfil(a.p)) delete a.p;
    return a;
  } catch {
    return null;
  }
}

export const linkAcesso = (t: string) => `${siteUrl()}/acesso?t=${encodeURIComponent(t)}`;
export const linkArquivo = (id: string, t: string) => `${siteUrl()}/api/baixar/${id}?t=${encodeURIComponent(t)}`;
export const arquivoPorId = (id: string) => ARQUIVOS.find((a) => a.id === id);
export const urlDireta = (id: string) => {
  const a = arquivoPorId(id);
  return a ? urlArquivo(a, siteUrl()) : null;
};

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const C = { petroleo: '#1F3342', teal: '#008A76', laranja: '#F08A3C', creme: '#FBF7F0', suave: '#F0F7EA', cinza: '#5E7080' };

function topo(titulo: string, texto: string) {
  return `<!doctype html><html><body style="margin:0;background:${C.creme};font-family:Arial,Helvetica,sans-serif;color:${C.petroleo}">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 14px">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:540px;background:#ffffff;border-radius:22px;padding:30px 26px">
<tr><td align="center"><img src="${siteUrl()}/icon.png" width="60" height="60" alt="" style="display:block;border-radius:14px"></td></tr>
<tr><td align="center" style="padding-top:10px;font-size:11px;letter-spacing:4px;color:${C.teal};font-weight:bold">MENU NO FREEZER</td></tr>
<tr><td align="center" style="padding-top:16px;font-size:24px;font-weight:bold;line-height:1.25">${titulo}</td></tr>
<tr><td align="center" style="padding-top:10px;font-size:16px;line-height:1.55;color:${C.cinza}">${texto}</td></tr>`;
}
const fim = (aviso = '') => `</table>
${aviso ? `<p style="max-width:540px;font-size:11px;line-height:1.5;color:#8a96a0;padding:14px 10px 0">${aviso}</p>` : ''}
</td></tr></table></body></html>`;
const botao = (href: string, t: string) =>
  `<tr><td align="center" style="padding-top:22px"><a href="${href}" style="background:${C.teal};color:#ffffff;text-decoration:none;font-weight:bold;font-size:17px;padding:15px 28px;border-radius:14px;display:inline-block">${t}</a></td></tr>`;
const linhaArquivo = (href: string, titulo: string, desc: string) =>
  `<tr><td style="padding:10px 0;border-bottom:1px solid #EFE6D8"><a href="${href}" style="color:${C.teal};font-weight:bold;font-size:15px;text-decoration:none">⬇ ${esc(titulo)}</a><br><span style="font-size:13px;color:${C.cinza}">${esc(desc)}</span></td></tr>`;

function html(a: Acesso, t: string): string {
  const primeiro = (a.n || '').trim().split(/\s+/)[0] || '';
  const perfil = a.p ? PERFIS[a.p] : null;
  const grupo = (g: Grupo) => {
    const lista = ARQUIVOS.filter((x) => x.grupo === g && podeBaixar(x, a.b, a.p) && (!x.perfil || x.perfil === a.p));
    if (!lista.length) return '';
    return `<tr><td style="padding-top:22px;font-size:12px;font-weight:bold;letter-spacing:2px;color:${C.laranja};text-transform:uppercase">${GRUPOS[g].titulo}</td></tr>${lista.map((x) => linhaArquivo(linkArquivo(x.id, t), x.titulo, x.desc)).join('')}`;
  };
  const semPerfil = !perfil
    ? `<tr><td style="padding-top:18px;font-size:15px;line-height:1.55;background:${C.suave};border-radius:14px;padding:14px 16px"><b>Seu cardápio personalizado</b> está na sua área de downloads: abra pelo botão acima e confirme o seu perfil para baixar o cardápio e a lista de compras.</td></tr>`
    : '';
  return (
    topo(
      `${primeiro ? `${esc(primeiro)}, suas` : 'Suas'} 150 receitas chegaram! ❄️`,
      perfil
        ? `Aqui estão as suas <b>150 receitas para congelar</b> e o seu <b>Cardápio Sob Medida: ${esc(perfil.nome)}</b>, com a lista de compras, os guias e os 4 bônus. Os links ficam sempre disponíveis: guarde este e-mail.`
        : 'Aqui estão as suas 150 receitas para congelar, o seu cardápio personalizado, os guias e os 4 bônus. Os links ficam sempre disponíveis: guarde este e-mail.',
    ) +
    botao(linkAcesso(t), 'Abrir minha área de downloads') +
    `<tr><td style="padding-top:22px;font-size:15px;line-height:1.55;background:${C.suave};border-radius:14px;padding:14px 16px"><b>Por onde começar:</b> abra o cardápio e veja a <b>Semana 1</b>. Depois faça a lista de compras da semana e separe um dia para o primeiro preparo, seguindo o Guia de Preparo Otimizado.</td></tr>` +
    semPerfil +
    grupo('plano') +
    grupo('material') +
    grupo('bonus') +
    grupo('extra') +
    `<tr><td style="padding-top:24px;font-size:13px;line-height:1.5;color:${C.cinza}">Algum link não abriu? Use o botão acima ou responda este e-mail${marca.suporte ? ` / escreva para ${esc(marca.suporte)}` : ''}.</td></tr>` +
    fim('Material para uso pessoal: não compartilhe os arquivos. O cardápio não é uma dieta e não substitui orientação de nutricionista ou médico.')
  );
}

async function enviar(to: string, subject: string, corpo: string, chave?: string): Promise<{ ok: boolean; erro?: string }> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return { ok: false, erro: 'RESEND_API_KEY ou EMAIL_FROM não configurados' };
  const headers: Record<string, string> = { authorization: `Bearer ${key}`, 'content-type': 'application/json' };
  if (chave) headers['Idempotency-Key'] = chave.slice(0, 256);
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers,
      body: JSON.stringify({ from, to, reply_to: marca.suporte || undefined, subject, html: corpo }),
    });
    if (!r.ok) {
      const txt = await r.text();
      console.error('resend', r.status, txt);
      return { ok: false, erro: `Resend ${r.status}: ${txt.slice(0, 200)}` };
    }
    return { ok: true };
  } catch (e) {
    console.error('resend', e);
    return { ok: false, erro: String(e) };
  }
}

/** E-mail com o acesso. `chave` evita e-mail repetido quando a Kiwify manda o mesmo aviso de novo. */
export async function enviarAcesso(a: Acesso, chave?: string): Promise<{ ok: boolean; erro?: string }> {
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) return { ok: false, erro: 'RESEND_API_KEY ou EMAIL_FROM não configurados' };
  if (!segredo()) return { ok: false, erro: 'ENTREGA_SECRET não configurado' };
  const assunto = a.p ? `Suas 150 receitas + Cardápio ${PERFIS[a.p].nome} chegaram ❄️` : 'Suas 150 receitas + Cardápio Personalizado chegaram ❄️';
  return enviar(a.e, assunto, html(a, criarToken(a)), chave);
}

/** Order bump aprovado (a Kiwify manda como compra à parte): e-mail só com o material extra. */
export async function enviarBump(a: Acesso, bumpId: string, chave?: string): Promise<{ ok: boolean; erro?: string }> {
  const bump = BUMPS.find((b) => b.id === bumpId);
  const arqs = arquivosDoBump(bumpId);
  if (!bump) return { ok: false, erro: 'bump desconhecido' };
  if (!arqs.length) return { ok: false, erro: `material do bump "${bump.nome}" não cadastrado em src/config/entrega.ts` };
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) return { ok: false, erro: 'RESEND_API_KEY ou EMAIL_FROM não configurados' };
  if (!segredo()) return { ok: false, erro: 'ENTREGA_SECRET não configurado' };
  const t = criarToken({ ...a, b: [bumpId] });
  const primeiro = (a.n || '').trim().split(/\s+/)[0] || '';
  const corpo =
    topo(`${primeiro ? `${esc(primeiro)}, seu` : 'Seu'} material extra chegou ❄️`, `<b>${esc(bump.nome)}</b>`) +
    arqs.map((f) => linhaArquivo(linkArquivo(f.id, t), f.titulo, f.desc)).join('') +
    botao(linkAcesso(t), 'Abrir minha área de downloads') +
    `<tr><td style="padding-top:18px;font-size:13px;color:${C.cinza};line-height:1.5">O cardápio, as receitas e os bônus chegam em outro e-mail (“Suas 150 receitas + Cardápio… chegaram”). Guarde os dois.</td></tr>` +
    fim();
  return enviar(a.e, `Seu material extra chegou: ${bump.nome} ❄️`, corpo, chave);
}
