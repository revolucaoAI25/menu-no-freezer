'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight, Check, ChefHat, ClipboardList, Lock, ShoppingCart, Snowflake, Sparkles, Timer, Wallet, Boxes, ShieldCheck, Zap } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ICONES, Logo, Pote } from './Marca';
import { AvatarChef, Depoimentos, Estrelas, Oferta } from './Oferta';
import { Livro } from './Livro';
import { avaliacao, chef, ebookGeral, ebooks, garantiaDias, PROPORCAO_EBOOK, PROPORCAO_GERAL } from '@/config/oferta';
import { PERGUNTAS, economiaMes, numPessoas, perfilDe, um, varios, type Pergunta, type Respostas } from '@/lib/quiz';
import { track, trackCustom } from '@/lib/tracking';
import { etapa } from '@/lib/funil';

const SEQ = ['inicio', 'pessoas', 'objetivo', 'delivery', 'economia', 'orcamento', 'estilo', 'gosta', 'receitas', 'evita', 'rotina', 'cozinha', 'freezer', 'analise', 'plano'] as const;
type Tela = (typeof SEQ)[number];
const ehTela = (t: string): t is Tela => (SEQ as readonly string[]).includes(t);
const PERG = Object.fromEntries(PERGUNTAS.map((p) => [p.id, p])) as Record<string, Pergunta>;

const K = 'mnf:r';
const ler = (): Respostas => {
  try {
    return JSON.parse(sessionStorage.getItem(K) || '{}');
  } catch {
    return {};
  }
};
const gravar = (r: Respostas) => {
  try {
    sessionStorage.setItem(K, JSON.stringify(r));
  } catch {
    /* modo privado */
  }
};
/** Guarda só o perfil (sem respostas) para a página de obrigado e a área de downloads mostrarem o cardápio certo. */
const gravarPerfil = (p: string) => {
  try {
    localStorage.setItem('mnf:perfil', p);
  } catch {
    /* ignore */
  }
};

export function Funil() {
  const [tela, setTela] = useState<Tela>('inicio');
  const [r, setR] = useState<Respostas>({});
  const [pronto, setPronto] = useState(false);
  const iniciou = useRef(false);

  useEffect(() => {
    etapa('abertura');
    const salvo = ler();
    setR(salvo);
    const h = location.hash.slice(1);
    if (ehTela(h) && h !== 'inicio') {
      // Sem respostas não tem plano: volta para o começo.
      const temTudo = PERGUNTAS.every((p) => salvo[p.id] !== undefined);
      if ((h === 'plano' || h === 'analise') && !temTudo) history.replaceState(null, '', location.pathname + location.search);
      else setTela(h === 'analise' ? 'plano' : h);
    }
    setPronto(true);
    const onPop = () => {
      const t = location.hash.slice(1);
      setTela(ehTela(t) ? (t === 'analise' ? 'plano' : t) : 'inicio');
    };
    addEventListener('popstate', onPop);
    return () => removeEventListener('popstate', onPop);
  }, []);

  const ir = useCallback((t: Tela, substituir = false) => {
    const url = t === 'inicio' ? location.pathname + location.search : `${location.pathname}${location.search}#${t}`;
    if (substituir) history.replaceState(null, '', url);
    else history.pushState(null, '', url);
    setTela(t);
    window.scrollTo({ top: 0, behavior: 'instant' });
    const i = SEQ.indexOf(t);
    if (t !== 'inicio') {
      trackCustom('QuizEtapa', { etapa: i });
      etapa(t);
    }
    if (t === 'plano') trackCustom('QuizConcluido');
  }, []);

  const proxima = useCallback((t: Tela) => ir(SEQ[SEQ.indexOf(t) + 1]), [ir]);

  const responder = useCallback(
    (id: string, v: string | string[], avancar: boolean) => {
      setR((old) => {
        const n = { ...old, [id]: v };
        gravar(n);
        return n;
      });
      if (!iniciou.current && id === 'pessoas') {
        iniciou.current = true;
        trackCustom('QuizInicio');
      }
      if (avancar) setTimeout(() => proxima(id as Tela), 300);
    },
    [proxima],
  );

  const perfil = useMemo(() => perfilDe(r), [r]);
  useEffect(() => {
    if (tela === 'plano') gravarPerfil(perfil);
  }, [tela, perfil]);

  if (!pronto) return <div className="min-h-dvh" />;

  if (tela === 'inicio') return <Inicio onComecar={() => ir('pessoas')} />;
  if (tela === 'analise') return <Analise r={r} onFim={() => ir('plano', true)} />;
  if (tela === 'plano') return <Oferta r={r} perfil={perfil} />;

  const etapas = SEQ.filter((t) => t !== 'inicio' && t !== 'analise' && t !== 'plano');
  const pos = etapas.indexOf(tela) + 1;
  const pct = Math.round((pos / (etapas.length + 1)) * 100);

  return (
    <div className="min-h-dvh pb-32">
      <SaidaQuiz pct={pct} />
      <Topo pct={pct} onVoltar={() => history.back()} />
      <main key={tela} className="wrap animate-entra pt-5">
        {tela === 'economia' ? (
          <TelaEconomia r={r} onSeguir={() => proxima('economia')} />
        ) : tela === 'receitas' ? (
          <TelaReceitas r={r} onSeguir={() => proxima('receitas')} />
        ) : (
          <PerguntaTela p={PERG[tela]} n={PERGUNTAS.findIndex((p) => p.id === tela) + 1} valor={r[tela]} onResponder={responder} onSeguir={() => proxima(tela)} />
        )}
      </main>
    </div>
  );
}

/** Popup quando o mouse sai da página no meio do quiz (computador). Uma vez por visita. */
function SaidaQuiz({ pct }: { pct: number }) {
  const [aberto, setAberto] = useState(false);
  useEffect(() => {
    const onLeave = (e: MouseEvent) => {
      if (e.clientY > 0) return;
      try {
        if (sessionStorage.getItem('mnf:saida-quiz')) return;
        sessionStorage.setItem('mnf:saida-quiz', '1');
      } catch {
        /* ignore */
      }
      setAberto(true);
    };
    document.addEventListener('mouseleave', onLeave);
    return () => document.removeEventListener('mouseleave', onLeave);
  }, []);
  if (!aberto) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-petroleo/70 p-3" onClick={() => setAberto(false)}>
      <div className="wrap animate-entra !px-0" onClick={(e) => e.stopPropagation()}>
        <div className="rounded-[24px] bg-white p-5 text-center shadow-suave">
          <p className="font-display text-[22px] font-black leading-tight">Suas receitas já estão {pct}% prontas!</p>
          <p className="mt-2 text-[15px] leading-relaxed text-petroleo/70">Faltam só algumas perguntas para a {chef.nome} separar as suas 150 receitas e montar o plano da sua casa. Leva menos de 1 minuto.</p>
          <button onClick={() => setAberto(false)} className="btn-cta btn-brilho mt-4">
            Terminar agora <ArrowRight size={20} strokeWidth={2.6} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- topo */

function Topo({ pct, onVoltar }: { pct: number; onVoltar: () => void }) {
  return (
    <header className="sticky top-0 z-30 border-b border-petroleo/[.06] bg-creme-claro">
      <div className="wrap flex h-14 items-center justify-between">
        <button onClick={onVoltar} aria-label="Voltar" className="grid h-10 w-10 place-items-center rounded-full text-petroleo/70 transition hover:bg-petroleo/5">
          <ArrowLeft size={21} />
        </button>
        <Logo tamanho={26} />
        <span className="w-10 text-right font-display text-[13px] font-extrabold text-teal">{pct}%</span>
      </div>
      <div className="h-1.5 bg-teal-bg">
        <div className="h-full rounded-r-full bg-gradient-to-r from-teal to-suave transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </header>
  );
}

function Botao({ children, onClick, className = '' }: { children: React.ReactNode; onClick: () => void; className?: string }) {
  return (
    <button onClick={onClick} className={`btn-cta btn-brilho ${className}`}>
      {children} <ArrowRight size={20} strokeWidth={2.6} />
    </button>
  );
}

/** Barra presa no rodapé. Vai direto para o <body> (portal): dentro da tela animada, o "fixed" ficaria preso à animação. */
function BarraFixa({ children }: { children: React.ReactNode }) {
  const [el, setEl] = useState<HTMLElement | null>(null);
  useEffect(() => setEl(document.body), []);
  if (!el) return null;
  return createPortal(
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-petroleo/[.06] bg-creme-claro pb-[max(14px,env(safe-area-inset-bottom))] pt-3">
      <div className="wrap">{children}</div>
    </div>,
    el,
  );
}

/* -------------------------------------------------------------- início */

function Inicio({ onComecar }: { onComecar: () => void }) {
  const comecar = () => {
    track('ViewContent', { content_name: 'Quiz Menu no Freezer' });
    etapa('inicio');
    onComecar();
  };
  return (
    <div className="min-h-dvh overflow-x-hidden">
      <div className="bg-petroleo py-2 text-center text-[13px] font-bold text-white">
        <Sparkles size={14} className="mr-1 inline -translate-y-px text-laranja" /> 150 receitas para congelar + cardápio sob medida
      </div>

      <main className="wrap pb-14 pt-5">
        <div className="flex justify-center">
          <Logo tamanho={40} />
        </div>

        <div className="mt-5 text-center">
          <span className="chip">
            <ClipboardList size={14} /> Método do Cardápio Sob Medida
          </span>
          <h1 className="mt-3 font-display text-[29px] font-black leading-[1.1] tracking-[-.02em] text-petroleo">
            Emagreça comendo comida de verdade: <span className="text-teal">150 receitas saudáveis para congelar</span> num cardápio sob medida
          </h1>
          <p className="mt-3 text-[16.5px] leading-relaxed text-petroleo/75">
            <b className="text-petroleo">Proteína e calorias calculadas em cada porção</b>, tudo pronto no freezer para você não furar a dieta na correria. E de quebra até{' '}
            <span className="grifo font-extrabold text-petroleo">R$ 500 a menos</span> de delivery por mês.
          </p>
        </div>

        <Vitrine />

        <Botao onClick={comecar} className="mt-6 animate-pulso">
          Quero minhas receitas
        </Botao>
        <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[13.5px] font-bold text-petroleo/55">
          <Timer size={14} className="shrink-0" /> <span>Algumas perguntas rápidas · <span className="whitespace-nowrap">menos de 1 minuto</span></span>
        </p>
        <Confianca />

        <div className="mt-6 overflow-hidden rounded-[20px] bg-white shadow-cartao">
          {chef.capa && (
            <div className="relative">
              <Image src={chef.capa} alt={`${chef.nome} com o caderno de receitas`} width={720} height={900} sizes="(max-width: 520px) 100vw, 480px" className="aspect-[5/4] w-full object-cover object-[center_30%]" />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[12.5px] font-extrabold text-teal-escuro shadow">
                {chef.nome} · {chef.curto.split(' · ')[1] ?? chef.curto}
              </span>
            </div>
          )}
          <div className="flex items-center gap-3 p-3.5">
            {!chef.capa && <AvatarChef tamanho={52} />}
            <div className="min-w-0">
              <p className="text-[14.5px] font-bold leading-snug text-petroleo/80">“{chef.citacao}”</p>
              <p className="mt-1 text-[12.5px] font-extrabold text-teal-escuro">
                {chef.nome} · {chef.papel}
              </p>
            </div>
          </div>
        </div>

        <ul className="mt-7 grid grid-cols-3 gap-2 text-center">
          {[
            ['Sem passar fome', Sparkles],
            ['Sem receitas complicadas', ChefHat],
            ['Sem cozinhar todo dia', Snowflake],
          ].map(([t, I]) => {
            const Ic = I as typeof Wallet;
            return (
              <li key={t as string} className="rounded-2xl bg-white p-3 shadow-cartao">
                <Ic size={22} className="mx-auto text-teal" />
                <p className="mt-1.5 text-[12.5px] font-extrabold leading-tight">{t as string}</p>
              </li>
            );
          })}
        </ul>

        <section className="mt-9">
          <p className="rotulo text-center text-laranja">O que você recebe</p>
          <h2 className="mt-1.5 text-center font-display text-[22px] font-black leading-tight">Tudo para ter comida pronta no freezer</h2>
          <div className="mt-4 space-y-2.5">
            {[
              [ChefHat, '150 receitas saudáveis para congelar', 'com proteína e calorias calculadas por porção'],
              [ClipboardList, 'Cardápio personalizado', 'almoço e jantar do mês, montado para a sua casa'],
              [ShoppingCart, 'Lista de compras inteligente', 'só o que vai usar, sem desperdício'],
              [Snowflake, 'Guia de preparo e congelamento', 'cozinhe poucos dias, coma bem o mês todo'],
              [Boxes, 'Freezer organizado', 'cabe até em congelador pequeno'],
            ].map(([I, t, d]) => {
              const Ic = I as typeof Wallet;
              return (
                <div key={t as string} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-cartao">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-bg text-teal">
                    <Ic size={21} />
                  </span>
                  <div>
                    <p className="font-display text-[15.5px] font-black leading-tight">{t as string}</p>
                    <p className="text-[13.5px] leading-snug text-petroleo/60">{d as string}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-9 rounded-[22px] bg-petroleo p-5 text-white">
          <p className="rotulo text-suave">Como funciona</p>
          <ol className="mt-3 space-y-3">
            {[
              ['Planeje', 'Você responde o quiz e recebe as 150 receitas com o cardápio do mês.'],
              ['Compre', 'Vai ao mercado com a lista pronta, sem gastar à toa.'],
              ['Prepare', 'Cozinha em poucos dias, várias receitas de uma vez.'],
              ['Congele', 'Porciona, etiqueta e guarda do jeito certo.'],
              ['Aproveite', 'Todo dia é só tirar do freezer e esquentar.'],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-laranja font-display text-[14px] font-black">{i + 1}</span>
                <p className="text-[15px] leading-snug text-white/85">
                  <b className="text-white">{t}:</b> {d}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-9 -mx-4">
          <h2 className="px-4 text-center font-display text-[22px] font-black leading-tight">Quem já tem o freezer cheio</h2>
          <Depoimentos escritos />
        </section>

        <Botao onClick={comecar} className="mt-5">
          Quero minhas receitas
        </Botao>
        <p className="mt-6 text-center text-[12px] leading-relaxed text-petroleo/45">
          Não é dieta e não substitui orientação de nutricionista. Valores de economia são estimativas ilustrativas.
        </p>
      </main>
    </div>
  );
}

/** Selos de confiança. A nota só aparece quando preenchida com números reais (config/oferta.ts → avaliacao). */
function Confianca() {
  return (
    <div className="mt-4 space-y-2.5">
      {avaliacao.nota > 0 && avaliacao.total > 0 && (
        <div className="flex items-center justify-center gap-2 text-[14px] font-extrabold">
          <Estrelas size={16} />
          <span>
            {avaliacao.nota.toFixed(1).replace('.', ',')} de 5 · <span className="text-petroleo/60">{avaliacao.total.toLocaleString('pt-BR')} avaliações</span>
          </span>
        </div>
      )}
      <ul className="flex flex-wrap justify-center gap-x-3.5 gap-y-1.5 text-[12.5px] font-extrabold text-petroleo/65">
        <li className="flex items-center gap-1"><ShieldCheck size={14} className="text-teal" /> Garantia de {garantiaDias} dias</li>
        <li className="flex items-center gap-1"><Zap size={14} className="text-teal" /> Acesso na hora</li>
        <li className="flex items-center gap-1"><Lock size={13} className="text-teal" /> Compra segura</li>
      </ul>
    </div>
  );
}

function Vitrine() {
  return (
    <div className="relative mx-auto mt-6 h-[305px] w-full max-w-[360px]">
      <div aria-hidden className="absolute inset-x-8 bottom-10 h-7 rounded-[50%]" style={{ background: 'radial-gradient(closest-side, rgba(31,51,66,.32), transparent)' }} />
      <Livro src={ebooks.receitas!} proporcao={PROPORCAO_EBOOK} alt="Livro com 150 receitas para congelar" largura="37%" inclinar={16} className="absolute bottom-14 left-[1%] -rotate-[5deg]" prioridade />
      <Livro src={ebooks.cardapio!} proporcao={PROPORCAO_EBOOK} alt="Cardápio personalizado de 30 dias" largura="37%" inclinar={-16} className="absolute bottom-14 right-[1%] rotate-[5deg]" prioridade />
      <Livro src={ebookGeral} proporcao={PROPORCAO_GERAL} alt="E-book Menu no Freezer" largura="47%" inclinar={-8} className="absolute bottom-9 left-1/2 z-10 -translate-x-1/2" prioridade />
      <span className="absolute -bottom-1 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-laranja px-3.5 py-1.5 text-[13px] font-black text-white shadow-laranja">
        <ChefHat size={15} strokeWidth={2.6} /> 150 receitas para congelar
      </span>
    </div>
  );
}

/* ------------------------------------------------------------ pergunta */

const ANIMO = ['Vamos lá!', 'Ótimo começo', 'Isso ajuda muito', 'Anotado', 'Já está tomando forma', 'Quase na metade', 'Boa!', 'Falta pouco', 'Quase pronto', 'Última pergunta'];

function PerguntaTela({ p, n, valor, onResponder, onSeguir }: { p: Pergunta; n: number; valor: Respostas[string]; onResponder: (id: string, v: string | string[], avancar: boolean) => void; onSeguir: () => void }) {
  const sel = p.multi ? (Array.isArray(valor) ? valor : []) : typeof valor === 'string' ? [valor] : [];
  const clicar = (v: string) => {
    if (!p.multi) return onResponder(p.id, v, true);
    let novo = sel.includes(v) ? sel.filter((x) => x !== v) : [...sel, v];
    if (p.exclusiva) novo = v === p.exclusiva ? (sel.includes(v) ? [] : [v]) : novo.filter((x) => x !== p.exclusiva);
    onResponder(p.id, novo, false);
  };
  const grade = p.multi && p.opcoes.length > 4 && !p.opcoes.some((o) => o.d || o.icone);
  return (
    <>
      <p className="text-[13px] font-extrabold uppercase tracking-[.12em] text-laranja">
        Pergunta {n} de {PERGUNTAS.length} · <span className="normal-case tracking-normal text-petroleo/50">{ANIMO[n - 1]}</span>
      </p>
      <h1 className="mt-2 titulo">{p.titulo}</h1>
      {p.sub && <p className="mt-2 text-[15.5px] leading-snug text-petroleo/65">{p.sub}</p>}
      <div className={`mt-5 ${grade ? 'grid grid-cols-2 gap-2.5' : 'space-y-2.5'}`}>
        {p.opcoes.map((o) => {
          const ativo = sel.includes(o.v);
          const Ic = o.icone ? ICONES[o.icone] : null;
          return (
            <button
              key={o.v}
              onClick={() => clicar(o.v)}
              className={`flex w-full items-center gap-3 rounded-2xl border-2 bg-white p-3.5 text-left shadow-cartao transition active:scale-[.985] ${ativo ? 'border-teal bg-teal-bg/60' : 'border-transparent hover:border-teal/30'} ${grade ? 'min-h-[64px]' : 'min-h-[62px]'}`}
            >
              {Ic && (
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${ativo ? 'bg-teal text-white' : 'bg-teal-bg text-teal'}`}>
                  <Ic size={20} />
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block font-display text-[16px] font-extrabold leading-tight">{o.t}</span>
                {o.d && <span className="mt-0.5 block text-[13.5px] leading-snug text-petroleo/55">{o.d}</span>}
              </span>
              <span className={`grid h-6 w-6 shrink-0 place-items-center ${p.multi ? 'rounded-md' : 'rounded-full'} border-2 ${ativo ? 'animate-pop border-teal bg-teal text-white' : 'border-petroleo/20'}`}>
                {ativo && <Check size={14} strokeWidth={3.2} />}
              </span>
            </button>
          );
        })}
      </div>
      {p.multi && (
        <BarraFixa>
          <button onClick={onSeguir} disabled={!sel.length} className="btn-cta">
            Continuar <ArrowRight size={20} strokeWidth={2.6} />
          </button>
        </BarraFixa>
      )}
    </>
  );
}

/* ---------------------------------------------------------- transições */

const fmt = (n: number) => n.toLocaleString('pt-BR');

function TelaEconomia({ r, onSeguir }: { r: Respostas; onSeguir: () => void }) {
  const eco = economiaMes(r);
  const nunca = um(r, 'delivery') === '0';
  return (
    <>
      <span className="chip !bg-laranja-bg !text-laranja-escuro">
        <Wallet size={14} /> Sua economia estimada
      </span>
      <h1 className="mt-3 titulo">
        {nunca ? (
          <>Você já cozinha em casa. Agora é cozinhar <span className="text-teal">menos vezes</span> e jogar menos comida fora.</>
        ) : (
          <>Cada refeição de fora custa até <span className="text-laranja">4x mais</span> do que a mesma comida feita em casa.</>
        )}
      </h1>

      <div className="cartao mt-5 p-5">
        <p className="text-[13px] font-extrabold uppercase tracking-[.1em] text-petroleo/50">Custo médio por refeição</p>
        <Barra rotulo="Delivery ou comida pronta" valor="R$ 35" pct={100} cor="bg-laranja" />
        <Barra rotulo="Feita em casa, do freezer" valor="R$ 9" pct={26} cor="bg-teal" />
        <p className="mt-2 text-[12px] text-petroleo/45">Cenário ilustrativo, com preços médios de mercado.</p>
      </div>

      <div className="mt-4 rounded-[22px] bg-petroleo p-5 text-center text-white">
        <p className="text-[14.5px] text-white/75">Para {numPessoas(r) === 1 ? 'você' : `${numPessoas(r) >= 5 ? '5 ou mais' : numPessoas(r)} pessoas`}, o Menu no Freezer pode economizar</p>
        <p className="mt-1 font-display text-[42px] font-black leading-none text-suave">até R$ {fmt(eco)}</p>
        <p className="mt-1 text-[14.5px] font-bold text-white/80">por mês · cerca de R$ {fmt(eco * 12)} em um ano</p>
      </div>
      <p className="mt-4 text-center text-[15px] leading-snug text-petroleo/70">
        Uma única refeição que você deixa de pedir <b className="text-petroleo">já paga as suas 150 receitas</b>.
      </p>
      <Botao onClick={onSeguir} className="mt-5">
        Continuar montando
      </Botao>
    </>
  );
}

function Barra({ rotulo, valor, pct, cor }: { rotulo: string; valor: string; pct: number; cor: string }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(pct), 120);
    return () => clearTimeout(t);
  }, [pct]);
  return (
    <div className="mt-3">
      <div className="flex justify-between text-[14.5px] font-extrabold">
        <span>{rotulo}</span>
        <span>{valor}</span>
      </div>
      <div className="mt-1.5 h-3.5 overflow-hidden rounded-full bg-creme">
        <div className={`h-full rounded-full ${cor} transition-[width] duration-1000 ease-out`} style={{ width: `${w}%` }} />
      </div>
    </div>
  );
}

const EXEMPLOS: Record<string, [string, 'laranja' | 'verde' | 'vermelho' | 'creme']> = {
  frango: ['Frango cremoso', 'creme'],
  carne: ['Carne de panela', 'vermelho'],
  massas: ['Lasanha de frango', 'laranja'],
  sopas: ['Sopa de abóbora', 'laranja'],
  marmitas: ['Marmita completa', 'verde'],
  vegetariano: ['Legumes refogados', 'verde'],
};

function TelaReceitas({ r, onSeguir }: { r: Respostas; onSeguir: () => void }) {
  const g = varios(r, 'gosta');
  const total = Math.min(150, 58 + g.length * 14);
  const potes = (g.length ? g : ['frango', 'carne', 'sopas']).slice(0, 3).map((x) => EXEMPLOS[x]);
  return (
    <>
      <span className="chip">
        <Sparkles size={14} /> Boa escolha
      </span>
      <h1 className="mt-3 titulo">
        Já separamos <span className="text-teal">{total} receitas</span> que combinam com o que vocês gostam
      </h1>
      <p className="mt-2 text-[15.5px] leading-snug text-petroleo/65">Todas testadas para congelar e continuar com gosto de feita na hora.</p>
      <div className="padrao relative mt-5 overflow-hidden rounded-[22px] p-5">
        <div className="space-y-3">
          {potes.map(([prato, cor], i) => (
            <Pote key={prato} prato={prato} cor={cor} data={['12/03', '13/03', '14/03'][i]} className={`animate-entra ${i === 1 ? 'ml-8' : i === 2 ? 'ml-4' : ''}`} />
          ))}
        </div>
      </div>
      <p className="mt-4 text-center text-[15px] leading-snug text-petroleo/70">
        Agora vamos ajustar os ingredientes e o preparo à <b className="text-petroleo">sua rotina</b>.
      </p>
      <Botao onClick={onSeguir} className="mt-5">
        Continuar
      </Botao>
    </>
  );
}

/* ------------------------------------------------------------- análise */

function Analise({ r, onFim }: { r: Respostas; onFim: () => void }) {
  const pessoas = numPessoas(r);
  const passos = useMemo(
    () => [
      `Calculando as porções para ${pessoas === 1 ? '1 pessoa' : `${pessoas >= 5 ? '5+' : pessoas} pessoas`}`,
      'Escolhendo as receitas do seu gosto',
      varios(r, 'evita').some((x) => x !== 'nada') ? 'Aplicando as trocas de ingredientes' : 'Equilibrando proteínas e legumes',
      'Encaixando a lista de compras no seu orçamento',
      'Organizando os dias de preparo na sua rotina',
      'Distribuindo os 30 dias no seu freezer',
    ],
    [r, pessoas],
  );
  const [i, setI] = useState(0);
  const fimRef = useRef(onFim);
  fimRef.current = onFim;
  useEffect(() => {
    const t = setInterval(() => setI((x) => x + 1), 720);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (i > passos.length) fimRef.current();
  }, [i, passos.length]);
  const pct = Math.min(100, Math.round((i / passos.length) * 100));
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex h-14 items-center justify-center">
        <Logo tamanho={26} />
      </header>
      <main className="wrap flex flex-1 flex-col items-center pt-6 text-center">
        <div className="relative h-36 w-36">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r="52" fill="none" stroke="#E4F3EE" strokeWidth="10" />
            <circle cx="60" cy="60" r="52" fill="none" stroke="#008A76" strokeWidth="10" strokeLinecap="round" strokeDasharray={2 * Math.PI * 52} strokeDashoffset={2 * Math.PI * 52 * (1 - pct / 100)} className="transition-[stroke-dashoffset] duration-700" />
          </svg>
          <span className="absolute inset-0 grid place-items-center font-display text-[32px] font-black text-teal">{pct}%</span>
        </div>
        <h1 className="mt-5 titulo">Separando as suas receitas e montando o seu plano</h1>
        <p className="mt-2 flex items-center justify-center gap-2 text-[14.5px] font-bold text-petroleo/60">
          <AvatarChef tamanho={28} /> Método da {chef.nome}, com as suas {PERGUNTAS.length} respostas
        </p>
        <ul className="mt-6 w-full space-y-2.5 text-left">
          {passos.map((p, k) => (
            <li key={p} className={`flex items-center gap-3 rounded-2xl bg-white p-3 shadow-cartao transition ${k <= i ? 'opacity-100' : 'opacity-35'}`}>
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${k < i ? 'bg-teal text-white' : 'bg-teal-bg text-teal'}`}>
                {k < i ? <Check size={15} strokeWidth={3} /> : k === i ? <span className="h-3 w-3 animate-spin rounded-full border-2 border-teal border-t-transparent" /> : <Lock size={13} />}
              </span>
              <span className="text-[15px] font-bold">{p}</span>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

