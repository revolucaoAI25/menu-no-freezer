import { timingSafeEqual } from 'crypto';
import { dbOn, rest } from '@/lib/server/db';

export const runtime = 'nodejs';

const json = (d: unknown, status = 200) => Response.json(d, { status, headers: { 'cache-control': 'no-store' } });

function senhaOk(req: Request) {
  const certa = process.env.ADMIN_PASSWORD || '';
  if (!certa) return true;
  const a = Buffer.from(req.headers.get('x-senha') || '');
  const b = Buffer.from(certa);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Período no fuso de Brasília. */
function periodo(p: string): { desde: Date; ate: Date } {
  const agora = new Date();
  const br = new Date(agora.getTime() - 3 * 3600e3);
  const meiaNoite = new Date(Date.UTC(br.getUTCFullYear(), br.getUTCMonth(), br.getUTCDate()) + 3 * 3600e3);
  if (p === 'ontem') return { desde: new Date(meiaNoite.getTime() - 864e5), ate: meiaNoite };
  if (p === '7d') return { desde: new Date(meiaNoite.getTime() - 6 * 864e5), ate: agora };
  if (p === '30d') return { desde: new Date(meiaNoite.getTime() - 29 * 864e5), ate: agora };
  return { desde: meiaNoite, ate: agora };
}

export async function GET(req: Request) {
  if (!senhaOk(req)) return json({ erro: 'unauthorized' }, 401);
  if (!dbOn()) return json({ erro: 'Supabase não configurado (SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY na Vercel).' }, 503);
  const u = new URL(req.url).searchParams;
  const { desde, ate } = periodo(u.get('p') || 'hoje');
  const campanha = u.get('campanha') || null;
  const anuncio = u.get('anuncio') || null;
  const [f, o] = await Promise.all([
    rest<{ evento: string; sessoes: number }[]>('rpc/mnf_funil', { method: 'POST', body: JSON.stringify({ desde, ate, campanha, anuncio }) }),
    rest<{ utm_campaign: string; utm_content: string; sessoes: number; checkouts: number }[]>('rpc/mnf_origens', { method: 'POST', body: JSON.stringify({ desde, ate }) }),
  ]);
  if (!f.ok) return json({ erro: f.erro }, 500);
  return json({ etapas: Object.fromEntries((f.data || []).map((x) => [x.evento, Number(x.sessoes)])), origens: o.data || [] });
}
