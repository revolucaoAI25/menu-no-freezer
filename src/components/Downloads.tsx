'use client';

import { Download, FileText, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ORDEM_PERFIS, PERFIS, ehPerfil, type PerfilId } from '@/lib/quiz';

export type Link = { id: string; titulo: string; desc: string; href: string; perfil?: PerfilId };

const lerPerfil = (): PerfilId | null => {
  try {
    const p = localStorage.getItem('mnf:perfil');
    return ehPerfil(p) ? p : null;
  } catch {
    return null;
  }
};

/**
 * Bloco "Seu plano personalizado": mostra só os arquivos do perfil.
 * O perfil vem do pedido (`fixo`) ou do quiz feito neste aparelho; se não houver, a pessoa confirma o dela.
 */
export function PlanoPerfil({ links, fixo }: { links: Link[]; fixo?: PerfilId }) {
  const [perfil, setPerfil] = useState<PerfilId | null>(fixo ?? null);
  const [pronto, setPronto] = useState(!!fixo);
  const [trocar, setTrocar] = useState(false);

  useEffect(() => {
    if (fixo) return;
    setPerfil(lerPerfil());
    setPronto(true);
  }, [fixo]);

  const escolher = (p: PerfilId) => {
    setPerfil(p);
    setTrocar(false);
    try {
      localStorage.setItem('mnf:perfil', p);
    } catch {
      /* ignore */
    }
  };

  if (!pronto) return <div className="h-40" />;

  if (!perfil || trocar) {
    return (
      <div>
        <p className="text-[14.5px] leading-snug text-petroleo/70">
          {trocar ? 'Escolha o cardápio que mais combina com a sua casa:' : 'Confirme o perfil da sua casa para baixar o seu cardápio e a sua lista de compras:'}
        </p>
        <div className="mt-3 space-y-2">
          {ORDEM_PERFIS.map((p) => (
            <button key={p} onClick={() => escolher(p)} className="w-full rounded-2xl border-2 border-transparent bg-creme-claro p-3.5 text-left transition hover:border-teal/40">
              <span className="block font-display text-[15.5px] font-black">{PERFIS[p].nome}</span>
              <span className="mt-0.5 block text-[13px] leading-snug text-petroleo/60">{PERFIS[p].foco.join(' · ')}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const meus = links.filter((l) => l.perfil === perfil);
  return (
    <div>
      <p className="chip">Cardápio: {PERFIS[perfil].nome}</p>
      <div className="mt-3 space-y-2.5">
        {meus.map((l) => (
          <Arquivo key={l.id} l={l} />
        ))}
      </div>
      {!fixo && (
        <button onClick={() => setTrocar(true)} className="mt-3 flex items-center gap-1.5 text-[13px] font-bold text-petroleo/50 underline">
          <RefreshCw size={13} /> Trocar o perfil do cardápio
        </button>
      )}
    </div>
  );
}

export function Arquivo({ l }: { l: Link }) {
  return (
    <a href={l.href} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl bg-creme-claro p-3.5 transition hover:bg-teal-bg">
      <FileText size={20} className="shrink-0 text-laranja" />
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[15px] font-black leading-snug">{l.titulo}</span>
        <span className="block text-[13px] leading-snug text-petroleo/60">{l.desc}</span>
      </span>
      <Download size={18} className="shrink-0 text-teal" />
    </a>
  );
}
