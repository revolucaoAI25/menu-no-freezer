/**
 * Supabase pela API REST (PostgREST), só no servidor e com a chave secreta.
 * Sem SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY o site funciona normalmente: só não guarda o funil.
 */
export const dbOn = () => !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

export async function rest<T = unknown>(path: string, init: RequestInit & { prefer?: string } = {}): Promise<{ ok: boolean; data: T | null; erro?: string }> {
  const url = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  if (!url || !key) return { ok: false, data: null, erro: 'Supabase não configurado' };
  // Aceita a chave nova (sb_secret_…, só no apikey) e a antiga service_role (JWT, também no Authorization).
  const headers: Record<string, string> = { apikey: key, 'content-type': 'application/json' };
  if (key.startsWith('eyJ')) headers.authorization = `Bearer ${key}`;
  if (init.prefer) headers.prefer = init.prefer;
  try {
    const r = await fetch(`${url}/rest/v1/${path}`, { ...init, headers: { ...headers, ...(init.headers as Record<string, string>) }, cache: 'no-store' });
    const txt = await r.text();
    if (!r.ok) {
      console.error('supabase', r.status, txt.slice(0, 200));
      return { ok: false, data: null, erro: `Supabase ${r.status}: ${txt.slice(0, 160)}` };
    }
    return { ok: true, data: txt ? (JSON.parse(txt) as T) : null };
  } catch (e) {
    return { ok: false, data: null, erro: String(e).slice(0, 160) };
  }
}
