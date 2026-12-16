'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Marca';
import { ORDEM_PERFIS, PERFIS } from '@/lib/quiz';
import { ETAPAS_FUNIL } from '@/lib/funil';

const KEY = 'mnf:pv';
const AUTH = 'mnf:admin';

type Status = { checkout: boolean; pixel: boolean; utmify: boolean; suporte: boolean; exemplo: boolean; resend: boolean; from: boolean; kiwify: boolean; utmifyApi: boolean; segredo: boolean; site: string };
const SENHA = 'mnf:admin-senha';

export function Painel({ status }: { status: Status }) {
  const [entrou, setEntrou] = useState(false);
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');
  const [pv, setPv] = useState<{ ex?: boolean; ph?: boolean }>({});

  useEffect(() => {
    try {
      setEntrou(sessionStorage.getItem(AUTH) === '1');
      setPv(JSON.parse(localStorage.getItem(KEY) || '{}'));
    } catch {
      /* ignore */
    }
  }, []);

  const salvar = (v: { ex?: boolean; ph?: boolean }) => {
    setPv(v);
    try {
      localStorage.setItem(KEY, JSON.stringify(v));
    } catch {
      /* ignore */
    }
  };

  const entrar = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');
    const r = await fetch('/api/admin', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ senha }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.ok) return setErro('Senha incorreta.');
    if (d.aviso) setAviso(d.aviso);
    try {
      sessionStorage.setItem(AUTH, '1');
      sessionStorage.setItem(SENHA, senha);
    } catch {
      /* ignore */
    }
    setEntrou(true);
  };

  return (
    <main className="wrap min-h-dvh py-10">
      <Logo />
      <h1 className="mt-6 text-[28px] font-bold">Painel</h1>
      {!entrou ? (
        <form onSubmit={entrar} className="cartao mt-6 space-y-3 p-5">
          <label className="block text-[14px] font-bold">Senha do painel</label>
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} className="w-full rounded-xl border border-petroleo/15 bg-white px-4 py-3 text-[16px] outline-none focus:border-teal" autoFocus />
          {erro && <p className="text-[14px] font-bold text-red-700">{erro}</p>}
          <button className="btn-cta !w-full !min-w-0">Entrar</button>
        </form>
      ) : (
        <div className="mt-6 space-y-5">
          {aviso && <p className="rounded-xl bg-alerta-claro p-3 text-[14px]">{aviso}</p>}


          <section className="cartao p-5">
            <h2 className="text-[18px] font-bold">Configuração</h2>
            <ul className="mt-3 space-y-2 text-[14.5px]">
              <Item ok={status.checkout} t="Link do checkout da Kiwify" d="NEXT_PUBLIC_CHECKOUT" />
              <Item ok={status.pixel} t={status.utmify ? 'Pixel pela Utmify' : 'Pixel da Meta'} d="NEXT_PUBLIC_UTMIFY_PIXEL_ID ou NEXT_PUBLIC_META_PIXEL_ID" />
              <Item ok={status.suporte} t="E-mail de suporte" d="NEXT_PUBLIC_SUPORTE_EMAIL" />
            </ul>
            <p className="mt-3 text-[13px] text-petroleo/55">Essas variáveis ficam na Vercel (Settings → Environment Variables) e valem depois de um novo deploy.</p>
          </section>

          <FunilPainel />

          <Entrega status={status} />

          <button
            type="button"
            onClick={() => {
              salvar({});
              try {
                sessionStorage.removeItem(AUTH);
                sessionStorage.removeItem(SENHA);
              } catch {
                /* ignore */
              }
              setEntrou(false);
            }}
            className="w-full text-center text-[13px] text-petroleo/55 underline"
          >
            Sair
          </button>
        </div>
      )}
    </main>
  );
}

function Chave({ on, set, t, d, off = false }: { on: boolean; set: (v: boolean) => void; t: string; d: string; off?: boolean }) {
  return (
    <button type="button" disabled={off} onClick={() => set(!on)} className="mt-4 flex w-full items-center gap-4 text-left disabled:opacity-50">
      <span className={`relative h-7 w-12 shrink-0 rounded-full transition ${on && !off ? 'bg-teal' : 'bg-petroleo/20'}`}>
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${on && !off ? 'left-6' : 'left-1'}`} />
      </span>
      <span>
        <span className="block font-display text-[15px] font-bold">{t}</span>
        <span className="block text-[13.5px] leading-snug text-petroleo/60">{d}</span>
      </span>
    </button>
  );
}

function Item({ ok, t, d }: { ok: boolean; t: string; d: string }) {
  return (
    <li className="flex gap-2.5">
      <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white ${ok ? 'bg-teal' : 'bg-alerta'}`}>{ok ? '✓' : '!'}</span>
      <span>
        <b>{t}</b> <span className="text-petroleo/50">· {ok ? 'configurado' : `falta ${d}`}</span>
      </span>
    </li>
  );
}

function Entrega({ status }: { status: Status }) {
  const [email, setEmail] = useState('');
  const [nome, setNome] = useState('');
  const [perfil, setPerfil] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; t: string; link?: string } | null>(null);
  const [enviando, setEnviando] = useState(false);
  const site = status.site || (typeof window !== 'undefined' ? window.location.origin : '');

  const agir = async (enviar: boolean) => {
    setEnviando(true);
    setMsg(null);
    let senha = '';
    try {
      senha = sessionStorage.getItem(SENHA) || '';
    } catch {
      /* ignore */
    }
    const r = await fetch('/api/admin/reenviar', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ senha, email, nome, perfil, enviar }) });
    const d = await r.json().catch(() => ({}));
    setEnviando(false);
    setMsg(d.ok ? { ok: true, t: enviar ? 'E-mail enviado.' : 'Link gerado (não enviado).', link: d.link } : { ok: false, t: d.erro || 'Não deu certo.', link: d.link });
  };

  return (
    <section className="cartao p-5">
      <h2 className="text-[18px] font-bold">Entrega por e-mail</h2>
      <p className="mt-1 text-[14px] text-petroleo/65">
        Compra aprovada na Kiwify → o site recebe o aviso e envia um e-mail (Resend) com o cardápio do perfil da compradora (vem do quiz, no sck do checkout), as receitas, os guias, os 4 bônus e uma área de downloads.
      </p>
      <ul className="mt-3 space-y-2 text-[14.5px]">
        <Item ok={status.resend} t="Chave do Resend" d="RESEND_API_KEY" />
        <Item ok={status.from} t="Remetente (domínio verificado no Resend)" d="EMAIL_FROM" />
        <Item ok={status.kiwify} t="Token do webhook da Kiwify" d="KIWIFY_WEBHOOK_TOKEN" />
        <Item ok={status.segredo} t="Segredo dos links de acesso" d="ENTREGA_SECRET" />
        <Item ok={status.utmifyApi} t="Credencial da API da Utmify (vendas dos order bumps)" d="UTMIFY_API_TOKEN" />
      </ul>
      <p className="mt-3 rounded-xl bg-creme-claro p-3 text-[13px] leading-relaxed text-petroleo/70">
        URL do webhook na Kiwify (evento <b>Compra aprovada</b>):<br />
        <code className="break-all font-bold text-petroleo">{site}/api/kiwify</code>
      </p>

      <h3 className="mt-5 font-display text-[15px] font-bold">Reenviar acesso</h3>
      <div className="mt-2 space-y-2">
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="e-mail da compradora" type="email" className="w-full rounded-xl border border-petroleo/15 bg-white px-4 py-3 text-[16px] outline-none focus:border-teal" />
        <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="nome (opcional)" className="w-full rounded-xl border border-petroleo/15 bg-white px-4 py-3 text-[16px] outline-none focus:border-teal" />
        <select value={perfil} onChange={(e) => setPerfil(e.target.value)} className="w-full rounded-xl border border-petroleo/15 bg-white px-4 py-3 text-[16px] outline-none focus:border-teal">
          <option value="">Cardápio: a compradora escolhe na área de downloads</option>
          {ORDEM_PERFIS.map((p) => (
            <option key={p} value={p}>
              Cardápio: {PERFIS[p].nome}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          <button type="button" disabled={enviando || !email} onClick={() => agir(true)} className="btn-cta !min-w-0 flex-1 disabled:opacity-50">
            {enviando ? 'Enviando…' : 'Enviar e-mail'}
          </button>
          <button type="button" disabled={enviando || !email} onClick={() => agir(false)} className="flex-1 rounded-full border border-petroleo/15 bg-white px-4 text-[14px] font-bold disabled:opacity-50">
            Só gerar o link
          </button>
        </div>
      </div>
      {msg && (
        <div className={`mt-3 rounded-xl p-3 text-[13.5px] ${msg.ok ? 'bg-suave-bg' : 'bg-alerta-claro'}`}>
          <b>{msg.t}</b>
          {msg.link && (
            <p className="mt-1 break-all">
              <a href={msg.link} target="_blank" rel="noreferrer" className="underline">
                {msg.link}
              </a>
            </p>
          )}
        </div>
      )}
    </section>
  );
}

type Origem = { utm_campaign: string; utm_content: string; sessoes: number; checkouts: number };

function FunilPainel() {
  const [p, setP] = useState('hoje');
  const [anuncio, setAnuncio] = useState('');
  const [d, setD] = useState<{ etapas?: Record<string, number>; origens?: Origem[]; erro?: string } | null>(null);

  useEffect(() => {
    let senha = '';
    try {
      senha = sessionStorage.getItem(SENHA) || '';
    } catch {
      /* ignore */
    }
    setD(null);
    const q = new URLSearchParams({ p });
    if (anuncio) q.set('anuncio', anuncio);
    fetch(`/api/admin/funil?${q}`, { headers: { 'x-senha': senha } })
      .then((r) => r.json())
      .then(setD)
      .catch(() => setD({ erro: 'Não foi possível carregar.' }));
  }, [p, anuncio]);

  const et = d?.etapas || {};
  const topo = et.abertura || 0;
  return (
    <section className="cartao p-5">
      <h2 className="text-[18px] font-bold">Funil: onde as pessoas param</h2>
      <p className="mt-1 text-[13.5px] text-petroleo/60">Visitantes únicos que chegaram em cada etapa. A % é sobre quem abriu a página; o número em vermelho é a queda em relação à etapa anterior.</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {[['hoje', 'Hoje'], ['ontem', 'Ontem'], ['7d', '7 dias'], ['30d', '30 dias']].map(([v, t]) => (
          <button key={v} type="button" onClick={() => setP(v)} className={`rounded-full px-3 py-1 text-[13px] font-bold ${p === v ? 'bg-teal text-white' : 'bg-petroleo/5'}`}>
            {t}
          </button>
        ))}
      </div>
      {d?.origens && d.origens.length > 0 && (
        <select value={anuncio} onChange={(e) => setAnuncio(e.target.value)} className="mt-3 w-full rounded-xl border border-petroleo/15 bg-white px-3 py-2 text-[14px]">
          <option value="">Todos os anúncios</option>
          {d.origens.map((o) => (
            <option key={o.utm_campaign + o.utm_content} value={o.utm_content === '(sem anúncio)' ? '' : o.utm_content}>
              {o.utm_content.split('|')[0]} · {o.sessoes} visitas · {o.checkouts} checkouts
            </option>
          ))}
        </select>
      )}
      {!d ? (
        <p className="mt-4 text-[14px] text-petroleo/50">Carregando…</p>
      ) : d.erro ? (
        <p className="mt-4 rounded-xl bg-alerta-claro p-3 text-[13.5px]">{d.erro}</p>
      ) : (
        <ul className="mt-4 space-y-1.5">
          {ETAPAS_FUNIL.map(([k, t], i) => {
            const n = et[k] || 0;
            const ant = i ? et[ETAPAS_FUNIL[i - 1][0]] || 0 : 0;
            const queda = i && ant ? Math.round((1 - n / ant) * 100) : 0;
            const pct = topo ? Math.round((n / topo) * 100) : 0;
            return (
              <li key={k} className="relative overflow-hidden rounded-lg bg-petroleo/[.04] px-3 py-1.5 text-[13.5px]">
                <span className="absolute inset-y-0 left-0 bg-teal/15" style={{ width: `${pct}%` }} />
                <span className="relative flex items-center justify-between gap-2">
                  <span className="font-bold">{t}</span>
                  <span className="shrink-0 tabular-nums">
                    <b>{n}</b> <span className="text-petroleo/50">· {pct}%</span>
                    {queda > 0 && <span className="ml-1.5 font-bold text-red-700">−{queda}%</span>}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
