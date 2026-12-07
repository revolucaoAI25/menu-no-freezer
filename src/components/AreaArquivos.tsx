import { BookOpen, ClipboardList, Gift, Sparkles } from 'lucide-react';
import { ARQUIVOS, GRUPOS, podeBaixar, type Grupo } from '@/config/entrega';
import type { PerfilId } from '@/lib/quiz';
import { Arquivo, PlanoPerfil, type Link } from './Downloads';

const ICONE: Record<Grupo, typeof Gift> = { plano: ClipboardList, material: BookOpen, bonus: Gift, extra: Sparkles };

/** Lista de arquivos por grupo (área de downloads e página de obrigado). */
export function AreaArquivos({ href, bumps = [], perfil, grupos = ['plano', 'material', 'bonus', 'extra'] }: { href: (id: string) => string; bumps?: string[]; perfil?: PerfilId; grupos?: Grupo[] }) {
  return (
    <>
      {grupos.map((g) => {
        const Icone = ICONE[g];
        const lista: Link[] = ARQUIVOS.filter((x) => x.grupo === g && podeBaixar(x, bumps)).map((x) => ({ id: x.id, titulo: x.titulo, desc: x.desc, perfil: x.perfil, href: href(x.id) }));
        if (!lista.length) return null;
        return (
          <section key={g} className="cartao p-5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-teal-bg text-teal">
                <Icone size={18} />
              </span>
              <div>
                <h2 className="font-display text-[17px] font-black leading-tight">{GRUPOS[g].titulo}</h2>
                {GRUPOS[g].desc && <p className="text-[13.5px] text-petroleo/60">{GRUPOS[g].desc}</p>}
              </div>
            </div>
            <div className="mt-4 space-y-2.5">{g === 'plano' ? <PlanoPerfil links={lista} fixo={perfil} /> : lista.map((l) => <Arquivo key={l.id} l={l} />)}</div>
          </section>
        );
      })}
    </>
  );
}
