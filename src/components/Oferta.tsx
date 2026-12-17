'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  AlarmClock, ArrowRight, BadgeCheck, CalendarDays, Check, ChefHat, ChevronDown, ClipboardList, CreditCard, Gift, Lock, Mail, QrCode,
  ShieldCheck, ShoppingCart, Snowflake, Sparkles, Star, Tag, Users, Wallet, X, Boxes, Flame, Leaf, Drumstick, Scale, Clock,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Livro } from './Livro';
import { Logo } from './Marca';
import {
  bonus, brl, checkout, depoimentos, depoimentosAviso, depoimentosPrints, entregaveis, faq, garantiaDias, marca, preco, prova,
  capas, capaCardapio, ebooks, ebookCardapio, ebookGeral, PROPORCAO_EBOOK, PROPORCAO_GERAL, chef, fotos, reservaMinutos, valorTotal, type Item,
} from '@/config/oferta';
import { CATS, PERFIS, PERGUNTAS, ajustes, um, economiaMes, feitoPara, mapaDoMes, numPessoas, porcoesMes, type Cat, type PerfilId, type Respostas } from '@/lib/quiz';
import { comPerfil, destinoCheckout, track } from '@/lib/tracking';
import { etapa } from '@/lib/funil';

const DIAS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
const fmt = (n: number) => n.toLocaleString('pt-BR');
const CTA = 'Quero minhas 150 receitas';

export function Oferta({ r, perfil }: { r: Respostas; perfil: PerfilId }) {
  const P = PERFIS[perfil];
  const eco = economiaMes(r);
  const precoRef = useRef<HTMLDivElement>(null);
  const [barra, setBarra] = useState(false);
  const [popup, setPopup] = useState(false);
  const popupMostrado = useRef(false);

  useEffect(() => {
    track('ViewContent', { content_name: 'Oferta Menu no Freezer', value: preco, currency: 'BRL' });
  }, []);

  useEffect(() => {
    const el = precoRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) etapa('preco');
      setBarra(!e.isIntersecting && e.boundingClientRect.top < 0);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Popup de saída: no botão voltar (celular) e quando o mouse sai pela parte de cima (computador). Uma vez só.
  useEffect(() => {
    const abrir = () => {
      if (popupMostrado.current) return false;
      popupMostrado.current = true;
      setPopup(true);
      return true;
    };
    history.pushState({ mnfSaida: 1 }, '', location.href);
    const onPop = () => {
      if (location.hash === '#plano' && abrir()) history.pushState({ mnfSaida: 1 }, '', location.href);
    };
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) abrir();
    };
    addEventListener('popstate', onPop);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      removeEventListener('popstate', onPop);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const comprar = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!checkout) {
        e.preventDefault();
        precoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      e.preventDefault();
      etapa('checkout');
      track('InitiateCheckout', { value: preco, currency: 'BRL', content_name: 'Menu no Freezer', content_category: perfil });
      location.href = comPerfil(destinoCheckout(checkout, e.currentTarget.href), perfil);
    },
    [perfil],
  );

  const ajs = ajustes(r);
  const saude = ['emagrecer', 'saude'].includes(um(r, 'objetivo'));

  return (
    <div className="min-h-dvh overflow-x-hidden pb-28">
      <header className="flex justify-center pt-4">
        <Logo tamanho={34} />
      </header>

      {/* 1. Resultado */}
      <section className="wrap pt-4 text-center">
        <span className="chip animate-pop !bg-suave-bg !text-teal-escuro">
          <BadgeCheck size={15} /> Seu kit personalizado está pronto
        </span>
        <h1 className="mt-3 font-display text-[28px] font-black leading-[1.12] tracking-[-.02em]">
          {saude ? (
            <>
              Seu <span className="text-teal">cardápio para emagrecer sem passar fome</span> e suas <span className="text-teal">150 receitas saudáveis</span> estão prontos
            </>
          ) : (
            <>
              Seu <span className="text-teal">cardápio personalizado</span> e suas <span className="text-teal">150 receitas saudáveis para congelar</span> estão prontos
            </>
          )}
        </h1>
        <p className="mt-2.5 text-[15.5px] leading-relaxed text-petroleo/70">
          Escolhidas e organizadas com as suas {PERGUNTAS.length} respostas, no Cardápio Sob Medida <b className="text-teal-escuro">{P.nome}</b>. {P.resumo}
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          <span className="text-[12.5px] font-extrabold uppercase tracking-[.08em] text-petroleo/45">Feito para:</span>
          {feitoPara(r).map((t) => (
            <span key={t} className="rounded-full bg-white px-2.5 py-0.5 text-[12.5px] font-extrabold text-petroleo/75 shadow-cartao">
              {t}
            </span>
          ))}
        </div>
      </section>

      <section className="wrap pt-5">
        <KitPronto perfil={P.nome} id={perfil} />
      </section>

      {/* 2. Números do plano */}
      <section className="wrap pt-5">
        <div className="grid grid-cols-2 gap-2.5">
          <Numero icone={ChefHat} n="150 receitas" t="com proteína e kcal por porção" />
          <Numero icone={Users} n={`${fmt(porcoesMes(r))} porções`} t={`para ${numPessoas(r) === 1 ? 'você' : `${numPessoas(r) >= 5 ? '5+' : numPessoas(r)} pessoas`}`} />
          <Numero icone={Wallet} n={`até R$ ${fmt(eco)}`} t="de economia por mês*" destaque />
          <Numero icone={CalendarDays} n={`${mapaDoMes(r, perfil).preparo.length} dias`} t="de preparo no mês inteiro" />
        </div>
        {ajs.length > 0 && (
          <div className="cartao mt-3 p-4">
            <p className="text-[12.5px] font-extrabold uppercase tracking-[.1em] text-petroleo/50">Ajustes aplicados às suas receitas e ao seu plano</p>
            <ul className="mt-2.5 space-y-1.5">
              {ajs.map((a) => (
                <li key={a} className="flex items-start gap-2 text-[14.5px] font-bold leading-snug">
                  <Check size={17} strokeWidth={3} className="mt-px shrink-0 text-teal" /> {a}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 3. Prévia: o mês, sem mostrar os pratos */}
      <section className="wrap pt-6">
        <MapaMes r={r} perfil={perfil} />
      </section>

      {/* 4. Preço */}
      <section id="preco" className="wrap scroll-mt-6 pt-6">
        <CaixaPreco refEl={precoRef} comprar={comprar} />
      </section>

      {/* 10. Depoimentos */}
      <section className="mt-10 bg-white py-10">
        <div className="wrap">
          <p className="rotulo text-center text-laranja">Quem já usa</p>
          <h2 className="mt-1.5 text-center titulo">Quem parou de furar a dieta (e de cozinhar todo dia)</h2>
          {prova.nota && (
            <p className="mt-2 flex items-center justify-center gap-1.5 text-[14px] font-bold text-petroleo/70">
              <Estrelas /> {prova.nota} {prova.pessoas && `· ${prova.pessoas} pessoas`}
            </p>
          )}
        </div>
        <Depoimentos />
      </section>

      {/* 5. Identificação */}
      <section className="wrap pt-12">
        <p className="rotulo text-center text-laranja">Isso parece familiar?</p>
        <h2 className="mt-1.5 text-center titulo">Por que a dieta sempre fura no meio da semana</h2>
        <p className="mt-2 text-center texto">Segunda-feira começa com tudo. Na quarta, a rotina ganha.</p>
        <ul className="mt-5 space-y-2.5">
          {[
            ['Chega às 19h cansada, com fome e sem nada pronto.', 'Aí é delivery, lanche ou pão com o que tiver.'],
            ['Faz marmita de frango com batata-doce e enjoa em 3 dias.', 'Comida sem graça não dura uma semana.'],
            ['Tenta comer pouco, passa fome e desconta no fim de semana.', 'A balança volta para onde estava.'],
            ['Não sabe quanto está comendo de verdade.', 'Prato montado no olho, sem ideia da proteína nem das calorias.'],
            ['Gasta com delivery o que pagaria a semana inteira de comida de verdade.', 'E ainda come pior.'],
          ].map(([t, d]) => (
            <li key={t} className="flex gap-3 rounded-2xl bg-white p-3.5 shadow-cartao">
              <span className="mt-px grid h-6 w-6 shrink-0 place-items-center rounded-full bg-alerta-claro text-alerta">
                <X size={14} strokeWidth={3} />
              </span>
              <span className="leading-snug">
                <b className="block text-[15px] font-extrabold">{t}</b>
                <span className="text-[13.5px] text-petroleo/60">{d}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-5 overflow-hidden rounded-[22px] bg-teal text-white">
          {fotos.marmitas && <Image src={fotos.marmitas} alt="Marmitas prontas para congelar" width={1000} height={625} sizes="(max-width: 520px) 100vw, 480px" className="aspect-[16/10] w-full object-cover" />}
          <div className="p-5">
            <p className="font-display text-[19px] font-black leading-snug">O problema não é falta de força de vontade. É não ter comida certa pronta na hora da fome.</p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/85">
              Quem tem o freezer cheio de comida de verdade, na porção certa, não depende de força de vontade às 19h. É só esquentar.
            </p>
          </div>
        </div>
      </section>

      {/* 5b. Como emagrece sem passar fome */}
      <section className="wrap pt-12">
        <p className="rotulo text-center text-laranja">O método</p>
        <h2 className="mt-1.5 text-center titulo">
          Como você emagrece <span className="grifo">sem passar fome</span>
        </h2>
        <div className="mt-5 space-y-3">
          {[
            [Drumstick, 'Proteína em toda refeição', 'Proteína segura a fome por mais tempo e protege os músculos. Cada receita mostra quantos gramas tem na porção.'],
            [Scale, 'Porção certa, já separada', 'A comida vai para o freezer porcionada, com as calorias do prato. Sem “só mais um pouquinho” e sem contar nada.'],
            [Clock, 'Pronta na hora da fome', 'É às 19h que a dieta fura. Com o freezer cheio, em 15 minutos tem comida de verdade no prato, antes de abrir o app do delivery.'],
          ].map(([I, t, d]) => {
            const Ic = I as typeof Lock;
            return (
              <div key={t as string} className="flex gap-3.5 rounded-2xl bg-white p-4 shadow-cartao">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-teal-bg text-teal">
                  <Ic size={21} />
                </span>
                <div>
                  <p className="font-display text-[16.5px] font-black leading-tight">{t as string}</p>
                  <p className="mt-1 text-[14px] leading-snug text-petroleo/70">{d as string}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 rounded-[22px] bg-petroleo p-4 text-white">
          <p className="text-center text-[12px] font-extrabold uppercase tracking-[.12em] text-white/60">Exemplos das 150 receitas · por porção</p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[
              ['Frango cremoso', '35 g', '310'],
              ['Bolo de carne', '30 g', '330'],
              ['Hambúrguer caseiro', '25 g', '240'],
            ].map(([n, p, k]) => (
              <div key={n} className="rounded-xl bg-white/[.08] px-1.5 py-2.5">
                <p className="text-[12.5px] font-bold leading-tight text-white/80">{n}</p>
                <p className="mt-1.5 font-display text-[22px] font-black leading-none text-suave">{p}</p>
                <p className="text-[11px] font-bold text-white/55">de proteína</p>
                <p className="mt-1 text-[12.5px] font-extrabold text-white/85">{k} kcal</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chef */}
      <section className="wrap pt-12">
        <Chef />
      </section>

      {/* 6. Entregáveis */}
      <section className="mt-12 bg-white py-10">
        <div className="wrap">
          <p className="rotulo text-center text-laranja">O que você recebe</p>
          <h2 className="mt-1.5 text-center titulo">150 receitas saudáveis e um plano para o mês inteiro</h2>
          <div className="mt-6 space-y-4">
            {entregaveis.map((it, i) => (
              <Entregavel key={it.id} it={it} n={i + 1} perfil={it.id === 'cardapio' ? P.nome : undefined} perfilId={perfil} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bônus */}
      <section className="padrao py-10">
        <div className="wrap">
          <p className="rotulo text-center text-laranja">
            <Gift size={14} className="mr-1 inline -translate-y-px" /> Bônus de hoje
          </p>
          <h2 className="mt-1.5 text-center titulo">+ 4 bônus para facilitar ainda mais</h2>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {bonus.map((b, i) => (
              <div key={b.id} className="flex flex-col rounded-[20px] bg-white p-4 shadow-cartao">
                <Livro src={ebooks[b.id] ?? b.img!} proporcao={ebooks[b.id] ? PROPORCAO_EBOOK : undefined} alt="" largura={92} inclinar={-14} className="mx-auto mb-3.5 mt-0.5" />
                <span className="text-[11px] font-black uppercase tracking-[.1em] text-laranja">Bônus {i + 1}</span>
                <p className="mt-1 font-display text-[15.5px] font-black leading-tight">{b.titulo}</p>
                <p className="mt-1.5 flex-1 text-[13px] leading-snug text-petroleo/65">{b.desc}</p>
                <p className="mt-3 text-[12.5px] font-extrabold">
                  <span className="text-petroleo/40 line-through">{brl(b.valor)}</span> <span className="ml-1 rounded-md bg-suave px-1.5 py-0.5 text-teal-escuro">GRÁTIS</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Economia */}
      <section className="wrap pt-12">
        <p className="rotulo text-center text-laranja">E de quebra, no seu bolso</p>
        <h2 className="mt-1.5 text-center titulo">
          Comer melhor ainda sai mais barato: se paga na <span className="grifo">primeira refeição</span>
        </h2>
        <div className="cartao mt-5 overflow-hidden">
          <table className="w-full text-[14.5px]">
            <thead>
              <tr className="bg-petroleo text-[12px] font-extrabold uppercase tracking-[.06em] text-white">
                <th className="px-3 py-2.5 text-left"> </th>
                <th className="px-2 py-2.5">Comprando pronto</th>
                <th className="px-2 py-2.5 text-suave">Menu no Freezer</th>
              </tr>
            </thead>
            <tbody className="text-center font-bold">
              <tr className="border-b border-petroleo/[.06]">
                <td className="px-3 py-3 text-left">Por refeição</td>
                <td className="text-alerta">R$ 35</td>
                <td className="text-teal">R$ 9</td>
              </tr>
              <tr className="border-b border-petroleo/[.06]">
                <td className="px-3 py-3 text-left">20 refeições no mês</td>
                <td className="text-alerta">R$ 700</td>
                <td className="text-teal">R$ 180</td>
              </tr>
              <tr className="bg-suave-bg">
                <td className="px-3 py-3 text-left font-black">Sobra no seu bolso</td>
                <td colSpan={2} className="font-display text-[17px] font-black text-teal-escuro">
                  R$ 520 por mês · R$ 6.240 por ano
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-center text-[14.5px] leading-snug text-petroleo/70">
          Uma única refeição trocada já economiza R$ 26, mais do que os <b className="text-petroleo">{brl(preco)}</b> do kit completo.
        </p>
        <p className="mt-1.5 text-center text-[11.5px] text-petroleo/45">*Cenário ilustrativo com preços médios. A economia real depende dos seus hábitos e da sua região.</p>
      </section>

      {/* 9. Como funciona */}
      <section className="wrap pt-12">
        <p className="rotulo text-center text-laranja">{marca.metodo}</p>
        <h2 className="mt-1.5 text-center titulo">Como o seu mês fica resolvido</h2>
        {fotos.freezer && <Image src={fotos.freezer} alt="Freezer organizado com potes etiquetados" width={1000} height={625} sizes="(max-width: 520px) 100vw, 480px" className="mt-5 aspect-[16/10] w-full rounded-[22px] object-cover shadow-suave" />}
        <div className="relative mt-6 space-y-3 before:absolute before:bottom-6 before:left-[21px] before:top-6 before:w-0.5 before:bg-teal/20">
          {[
            [ClipboardList, 'Personalização', 'As receitas e o cardápio foram escolhidos com as suas respostas: porções, objetivo, gostos e rotina.'],
            [ShoppingCart, 'Compra inteligente', 'Uma lista por semana, por seção do mercado. Sem esquecer nada e sem levar o que não vai usar.'],
            [ChefHat, 'Preparo otimizado', 'Você cozinha várias receitas no mesmo dia, na ordem certa, aproveitando panela e forno.'],
            [Snowflake, 'Congelamento estratégico', 'Porções certas, embalagem certa e etiqueta com data. A comida mantém sabor e textura.'],
            [Sparkles, 'Comida certa sempre à mão', 'Na hora da fome é só tirar do freezer e esquentar. Acabou o “o que eu como hoje?” e o delivery de emergência.'],
          ].map(([I, t, d]) => {
            const Ic = I as typeof Lock;
            return (
              <div key={t as string} className="relative flex gap-3.5">
                <span className="z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-teal text-white shadow-cta">
                  <Ic size={20} />
                </span>
                <div className="flex-1 rounded-2xl bg-white p-3.5 shadow-cartao">
                  <p className="font-display text-[16px] font-black">{t as string}</p>
                  <p className="mt-0.5 text-[14px] leading-snug text-petroleo/70">{d as string}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 11. Para quem é */}
      <section className="wrap pt-12">
        <h2 className="text-center titulo">Para quem é o Menu no Freezer</h2>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {['Quem quer emagrecer', 'Quem vive furando a dieta', 'Quem treina e precisa de proteína', 'Rotina corrida', 'Família com crianças', 'Quem mora sozinho', 'Comida caseira', 'Iniciante na cozinha'].map((t) => (
            <span key={t} className="chip !bg-white !text-petroleo shadow-cartao">
              <Check size={14} strokeWidth={3} className="text-teal" /> {t}
            </span>
          ))}
        </div>
      </section>

      {/* 12. Garantia */}
      <section className="wrap pt-12">
        <div className="flex gap-4 rounded-[22px] border-2 border-dashed border-teal/40 bg-white p-5">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-teal text-white shadow-cta">
            <ShieldCheck size={32} />
          </span>
          <div>
            <p className="font-display text-[19px] font-black leading-tight">Garantia de {garantiaDias} dias</p>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-petroleo/75">
              Baixe, leia, cozinhe. Se em {garantiaDias} dias você achar que não é para você, pede o reembolso e recebe 100% de volta, sem perguntas. O risco é todo nosso.
            </p>
          </div>
        </div>
      </section>

      {/* 13. Resumo + preço */}
      <section className="wrap pt-12">
        <h2 className="text-center titulo">Recapitulando o que você leva hoje</h2>
        <div className="mt-5">
          <KitPronto perfil={P.nome} id={perfil} compacto />
        </div>
        <div className="cartao mt-5 p-4">
          <ul className="space-y-2">
            {[...entregaveis, ...bonus].map((it, i) => (
              <li key={it.id} className="flex items-start gap-2 text-[14.5px] leading-snug">
                <Check size={17} strokeWidth={3} className="mt-px shrink-0 text-teal" />
                <span className="flex-1 font-bold">
                  {i >= entregaveis.length && <span className="text-laranja">Bônus: </span>}
                  {it.id === 'cardapio' ? `${it.titulo} (${P.nome})` : it.titulo}
                </span>
                <span className="shrink-0 text-[13px] font-bold text-petroleo/40 line-through">{brl(it.valor)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <CaixaPreco comprar={comprar} />
        </div>
      </section>

      {/* 14. FAQ */}
      <section className="wrap pt-12">
        <p className="rotulo text-center text-laranja">Dúvidas</p>
        <h2 className="mt-1.5 text-center titulo">Perguntas frequentes</h2>
        <div className="mt-5 space-y-2.5">
          {faq.map((f) => (
            <details key={f.p} className="group rounded-2xl bg-white shadow-cartao [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 font-display text-[15.5px] font-extrabold leading-snug">
                {f.p}
                <ChevronDown size={19} className="shrink-0 text-teal transition group-open:rotate-180" />
              </summary>
              <p className="px-4 pb-4 text-[14.5px] leading-relaxed text-petroleo/75">{f.r}</p>
            </details>
          ))}
        </div>
        <Cta comprar={comprar} className="mt-7" />
      </section>

      <footer className="wrap mt-12 border-t border-petroleo/10 pt-6 text-center text-[12px] leading-relaxed text-petroleo/50">
        <Logo tamanho={26} className="opacity-80" />
        <p className="mt-3">
          {marca.slogan} O cardápio não é uma dieta e não substitui orientação de nutricionista ou médico. Valores de economia são cenários ilustrativos.
        </p>
        <p className="mt-2 space-x-3">
          <Link href="/termos" className="underline">
            Termos de uso
          </Link>
          <Link href="/privacidade" className="underline">
            Privacidade
          </Link>
          <a href={`mailto:${marca.suporte}`} className="underline">
            Suporte
          </a>
        </p>
      </footer>

      {/* Barra fixa */}
      <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-petroleo/10 bg-white pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_24px_-12px_rgba(31,51,66,.25)] transition-transform duration-300 ${barra ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="wrap flex items-center gap-3">
          <div className="shrink-0 leading-tight">
            <p className="text-[11.5px] font-bold text-petroleo/45 line-through">{brl(valorTotal)}</p>
            <p className="font-display text-[22px] font-black text-teal">{brl(preco)}</p>
          </div>
          <a href={checkout || '#preco'} onClick={comprar} className="btn-cta btn-brilho !min-h-[50px] !text-[14.5px]">
            Liberar minhas receitas <ArrowRight size={18} strokeWidth={2.6} />
          </a>
        </div>
      </div>

      {popup && <PopupSaida perfil={P.nome} onFechar={() => setPopup(false)} comprar={comprar} />}
    </div>
  );
}

/* ------------------------------------------------------------- peças */

function Numero({ icone: Ic, n, t, destaque = false }: { icone: typeof Lock; n: string; t: string; destaque?: boolean }) {
  return (
    <div className={`rounded-2xl p-3.5 shadow-cartao ${destaque ? 'bg-petroleo text-white' : 'bg-white'}`}>
      <Ic size={19} className={destaque ? 'text-suave' : 'text-teal'} />
      <p className={`mt-1.5 font-display text-[19px] font-black leading-none ${destaque ? 'text-suave' : ''}`}>{n}</p>
      <p className={`mt-1 text-[12.5px] font-bold leading-tight ${destaque ? 'text-white/70' : 'text-petroleo/55'}`}>{t}</p>
    </div>
  );
}

function useReserva() {
  const [s, setS] = useState<number | null>(null);
  useEffect(() => {
    if (!reservaMinutos) return;
    let ini = Date.now();
    try {
      const v = Number(sessionStorage.getItem('mnf:reserva'));
      if (v && Date.now() - v < reservaMinutos * 60000) ini = v;
      else sessionStorage.setItem('mnf:reserva', String(ini));
    } catch {
      /* ignore */
    }
    const tick = () => setS(Math.max(0, Math.round((ini + reservaMinutos * 60000 - Date.now()) / 1000)));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  return s;
}

type Comprar = (e: React.MouseEvent<HTMLAnchorElement>) => void;

function Cta({ comprar, texto = CTA, className = '' }: { comprar: Comprar; texto?: string; className?: string }) {
  return (
    <a href={checkout || '#preco'} onClick={comprar} className={`btn-cta btn-brilho ${className}`}>
      {texto} <ArrowRight size={20} strokeWidth={2.6} className="shrink-0" />
    </a>
  );
}

function CaixaPreco({ refEl, comprar }: { refEl?: React.RefObject<HTMLDivElement | null>; comprar: Comprar }) {
  const tempo = useReserva();
  const desconto = Math.round((1 - preco / valorTotal) * 100);
  return (
    <div ref={refEl} className="relative overflow-hidden rounded-[24px] bg-white p-5 text-center shadow-suave ring-2 ring-teal">
      <span className="absolute right-0 top-0 rounded-bl-2xl bg-laranja px-3 py-1 text-[12px] font-black text-white">-{desconto}%</span>
      <p className="text-[13px] font-extrabold uppercase tracking-[.12em] text-petroleo/50">150 receitas + cardápio + guias + 4 bônus</p>
      <p className="mt-2 text-[15px] font-bold text-petroleo/50">
        de <span className="line-through">{brl(valorTotal)}</span> por apenas
      </p>
      <p className="font-display text-[54px] font-black leading-none tracking-[-.02em] text-teal">{brl(preco)}</p>
      <p className="mt-1 text-[14px] font-bold text-petroleo/60">pagamento único · sem mensalidade</p>
      {tempo !== null && (
        <p className={`mx-auto mt-3 flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-extrabold ${tempo > 0 ? 'bg-laranja-bg text-laranja-escuro' : 'bg-alerta-claro text-alerta'}`}>
          <AlarmClock size={15} />
          {tempo > 0 ? (
            <>
              Seu kit fica reservado por{' '}
              <span className="tabular-nums">
                {String(Math.floor(tempo / 60)).padStart(2, '0')}:{String(tempo % 60).padStart(2, '0')}
              </span>
            </>
          ) : (
            'Garanta agora, antes que a condição acabe'
          )}
        </p>
      )}
      <Cta comprar={comprar} className="mt-4 !text-[16px]" />
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[12.5px] font-bold text-petroleo/55">
        <span className="flex items-center gap-1">
          <QrCode size={14} /> Pix
        </span>
        <span className="flex items-center gap-1">
          <CreditCard size={14} /> Cartão
        </span>
        <span className="flex items-center gap-1">
          <Mail size={14} /> Acesso imediato
        </span>
        <span className="flex items-center gap-1">
          <ShieldCheck size={14} /> {garantiaDias} dias de garantia
        </span>
      </div>
    </div>
  );
}

function Entregavel({ it, n, perfil, perfilId }: { it: Item; n: number; perfil?: string; perfilId?: PerfilId }) {
  return (
    <div className="flex gap-3.5 rounded-[20px] bg-creme-claro p-3.5 ring-1 ring-petroleo/[.05]">
      <div className="relative w-[92px] shrink-0">
        {it.img ? (
          <Livro src={it.id === 'cardapio' && perfilId ? capaCardapio(perfilId) : it.img} alt="" largura={88} inclinar={-14} className="mt-1" />
        ) : (
          <div className="grid h-[132px] w-full place-items-center rounded-xl bg-gradient-to-br from-teal to-teal-escuro p-2 text-center shadow-livro">
            <div>
              <Image src="/img/marca/icone-sm.png" alt="" width={48} height={32} className="mx-auto brightness-0 invert" />
              <p className="mt-2 font-display text-[11px] font-black leading-tight text-white">{it.titulo}</p>
            </div>
          </div>
        )}
        <span className="absolute -left-1.5 -top-1.5 grid h-7 w-7 place-items-center rounded-full bg-laranja font-display text-[13px] font-black text-white shadow">{n}</span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-display text-[16px] font-black leading-tight">{it.titulo}</p>
        {perfil && (
          <span className="mt-1 inline-flex items-center gap-1 rounded-md bg-teal-bg px-1.5 py-0.5 text-[11.5px] font-extrabold text-teal-escuro">
            <Tag size={11} /> {perfil}
          </span>
        )}
        <p className="mt-1 text-[13.5px] leading-snug text-petroleo/70">{it.desc}</p>
        {it.itens && <p className="mt-1.5 text-[12px] font-bold leading-snug text-teal-escuro">{it.itens.join(' · ')}</p>}
        <p className="mt-1.5 text-[12.5px] font-bold text-petroleo/40">
          Valor: <span className="line-through">{brl(it.valor)}</span>
        </p>
      </div>
    </div>
  );
}

export function Estrelas({ size = 15 }: { size?: number }) {
  return (
    <span className="flex text-laranja">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={size} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
}

export function Depoimentos({ escritos = false }: { escritos?: boolean }) {
  if (depoimentosPrints.length && !escritos) {
    const lista = [...depoimentosPrints, ...depoimentosPrints];
    return (
      <div className="carrossel mt-6" style={{ ['--dur' as string]: `${depoimentosPrints.length * 7}s` }}>
        <div className="carrossel-trilho !items-start">
          {lista.map((d, i) => (
            <div key={i} className="pointer-events-none w-[262px] shrink-0 select-none overflow-hidden rounded-[22px] bg-white p-1.5 shadow-cartao ring-1 ring-petroleo/[.06]">
              <Image src={d.img} alt="Print de depoimento no WhatsApp" width={d.w} height={d.h} sizes="262px" draggable={false} className="h-auto w-full rounded-[17px]" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="wrap mt-5 space-y-3">
      {depoimentos.map((d) => (
        <figure key={d.nome} className="rounded-[20px] bg-white p-4 shadow-cartao ring-1 ring-petroleo/[.04]">
          <div className="flex items-center gap-2">
            <Estrelas />
            <span className="text-[13px] font-black text-petroleo/70">5,0</span>
          </div>
          <blockquote className="mt-2 text-[15px] leading-relaxed">“{d.txt}”</blockquote>
          <figcaption className="mt-3 flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-teal font-display text-[15px] font-black text-white">{d.nome[0]}</span>
            <span className="leading-tight">
              <b className="block text-[14px]">{d.nome}</b>
              <span className="text-[12.5px] text-petroleo/55">{d.info}</span>
            </span>
          </figcaption>
        </figure>
      ))}
      {depoimentosAviso && <p className="text-center text-[11.5px] text-petroleo/45">Depoimentos ilustrativos.</p>}
    </div>
  );
}

function PopupSaida({ perfil, onFechar, comprar }: { perfil: string; onFechar: () => void; comprar: Comprar }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-petroleo/70 p-3 sm:place-items-center" onClick={onFechar}>
      <div className="wrap animate-entra !px-0" onClick={(e) => e.stopPropagation()}>
        <div className="relative rounded-[24px] bg-white p-5 text-center shadow-suave">
          <button onClick={onFechar} aria-label="Fechar" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full text-petroleo/50 hover:bg-petroleo/5">
            <X size={20} />
          </button>
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-laranja-bg text-laranja">
            <Leaf size={26} />
          </span>
          <p className="mt-3 font-display text-[22px] font-black leading-tight">Espera! Suas 150 receitas já estão separadas</p>
          <p className="mt-2 text-[15px] leading-relaxed text-petroleo/70">
            As 150 receitas para congelar e o cardápio <b className="text-petroleo">{perfil}</b> foram montados com as suas respostas. Se sair agora, nada fica salvo. Por {brl(preco)}, menos que um único delivery, você começa a semana com a comida certa pronta.
          </p>
          <Cta comprar={comprar} texto="Liberar minhas receitas agora" className="mt-4" />
          <button onClick={onFechar} className="mt-3 text-[13.5px] font-bold text-petroleo/45 underline">
            Não, prefiro continuar furando a dieta
          </button>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------- kit, mapa, chef */

function KitPronto({ perfil, id, compacto = false }: { perfil: string; id: PerfilId; compacto?: boolean }) {
  return (
    <div className={`padrao relative overflow-hidden rounded-[24px] px-3 ${compacto ? 'pb-4 pt-5' : 'pb-5 pt-6'}`}>
      <div className="relative mx-auto h-[205px] w-full max-w-[340px] min-[360px]:h-[228px] min-[400px]:h-[248px]">
        <div aria-hidden className="absolute inset-x-6 bottom-1 h-6 rounded-[50%]" style={{ background: 'radial-gradient(closest-side, rgba(31,51,66,.32), transparent)' }} />
        <Livro src={ebooks.lista!} proporcao={PROPORCAO_EBOOK} alt="Lista de compras" largura="27%" inclinar={14} className="absolute bottom-7 left-0 -rotate-[8deg]" />
        <Livro src={ebooks.congelamento!} proporcao={PROPORCAO_EBOOK} alt="Manual do congelamento" largura="27%" inclinar={-14} className="absolute bottom-7 right-0 rotate-[8deg]" />
        <Livro src={ebooks.receitas!} proporcao={PROPORCAO_EBOOK} alt="150 receitas" largura="32%" inclinar={12} className="absolute bottom-3.5 left-[12%] z-10 -rotate-[3deg]" />
        <Livro src={ebookCardapio(id)} proporcao={PROPORCAO_EBOOK} alt={`Cardápio ${perfil}`} largura="32%" inclinar={-12} className="absolute bottom-3.5 right-[12%] z-10 rotate-[3deg]" />
        <Livro src={ebookGeral} proporcao={PROPORCAO_GERAL} alt="Menu no Freezer" largura="41%" inclinar={-6} className="absolute bottom-0 left-1/2 z-20 -translate-x-1/2" />
      </div>
      {!compacto && (
        <div className="mt-4 text-center">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-petroleo px-3.5 py-1.5 text-[13px] font-black text-white shadow-lg">
            <Lock size={14} strokeWidth={2.6} /> 150 receitas + cardápio {perfil}: falta só liberar
          </p>
        </div>
      )}
    </div>
  );
}

function MapaMes({ r, perfil }: { r: Respostas; perfil: PerfilId }) {
  const m = mapaDoMes(r, perfil);
  const cats = (Object.keys(m.contagem) as Cat[]).filter((c) => m.contagem[c] > 0).sort((a, b) => m.contagem[b] - m.contagem[a]);
  return (
    <div className="overflow-hidden rounded-[22px] bg-white shadow-suave ring-1 ring-petroleo/[.06]">
      <div className="flex items-center justify-between bg-teal px-4 py-3 text-white">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[.14em] text-white/70">Prévia do seu plano</p>
          <p className="font-display text-[17px] font-black leading-tight">Seu mês no freezer</p>
        </div>
        <CalendarDays size={26} className="text-white/80" />
      </div>
      <div className="p-4">
        <p className="text-[13.5px] leading-snug text-petroleo/65">60 refeições distribuídas para a sua casa: cada quadrado é um dia, com o almoço e o jantar.</p>
        <div className="mt-3 grid grid-cols-7 gap-1.5 text-center">
          {DIAS.map((d, i) => (
            <span key={i} className="text-[10.5px] font-extrabold text-petroleo/40">
              {d}
            </span>
          ))}
          {m.dias.map(([a, b], d) => {
            const prep = m.preparo.includes(d + 1);
            return (
              <div key={d} className={`relative rounded-lg p-1 ${prep ? 'bg-laranja-bg ring-1 ring-laranja/50' : 'bg-creme-claro'}`}>
                <span className="block text-[10px] font-extrabold leading-none text-petroleo/45">{d + 1}</span>
                <span className="mt-1 flex justify-center gap-0.5">
                  <i className="h-2.5 w-2.5 rounded-full" style={{ background: CATS[a].cor }} />
                  <i className="h-2.5 w-2.5 rounded-full" style={{ background: CATS[b].cor }} />
                </span>
                {prep && <ChefHat size={11} className="absolute -right-1 -top-1 rounded-full bg-laranja p-[1px] text-white" />}
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5">
          {cats.map((c) => (
            <span key={c} className="flex items-center gap-1.5 text-[12.5px] font-bold">
              <i className="h-2.5 w-2.5 rounded-full" style={{ background: CATS[c].cor }} /> {CATS[c].t} · {m.contagem[c]}
            </span>
          ))}
          <span className="flex items-center gap-1.5 text-[12.5px] font-bold text-laranja-escuro">
            <ChefHat size={13} /> {m.preparo.length} dias de preparo
          </span>
        </div>
      </div>
      <div className="space-y-2 border-t border-petroleo/[.06] p-4">
        {[
          [ClipboardList, 'O prato de cada dia, com a receita'],
          [ShoppingCart, 'Lista de compras das 4 semanas, por seção do mercado'],
          [Flame, 'O que cozinhar em cada dia de preparo'],
          [Boxes, 'Mapa do freezer para o seu espaço'],
        ].map(([I, t]) => {
          const Ic = I as typeof Lock;
          return (
            <div key={t as string} className="flex items-center gap-3 rounded-xl bg-creme-claro px-3 py-2.5">
              <Ic size={18} className="shrink-0 text-teal" />
              <span className="flex-1 text-[14px] font-bold">{t as string}</span>
              <Lock size={15} className="text-petroleo/35" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

const negrito = (t: string) => t.split(/\*\*(.+?)\*\*/g).map((x, i) => (i % 2 ? <b key={i} className="text-petroleo">{x}</b> : x));

export function AvatarChef({ tamanho = 44, className = '' }: { tamanho?: number; className?: string }) {
  return chef.foto ? (
    <Image src={chef.foto} alt={chef.nome} width={tamanho * 2} height={tamanho * 2} sizes={`${tamanho}px`} className={`shrink-0 rounded-full object-cover ring-2 ring-white ${className}`} style={{ width: tamanho, height: tamanho }} />
  ) : (
    <span className={`grid shrink-0 place-items-center rounded-full bg-teal font-display font-black text-white ring-2 ring-white ${className}`} style={{ width: tamanho, height: tamanho, fontSize: tamanho * 0.36 }}>
      {chef.nome.replace(/^Chef\s+/i, '').slice(0, 2)}
    </span>
  );
}

function Chef() {
  return (
    <div className="overflow-hidden rounded-[24px] bg-white shadow-suave ring-1 ring-petroleo/[.06]">
      {chef.destaque && <Image src={chef.destaque} alt={`${chef.nome} na cozinha`} width={800} height={1000} sizes="(max-width: 520px) 100vw, 480px" className="aspect-[4/5] w-full object-cover" />}
      <div className="p-5">
        <p className="rotulo text-laranja">A nutricionista por trás do método</p>
        <div className="mt-2 flex items-center gap-3">
          {!chef.destaque && <AvatarChef tamanho={58} />}
          <div>
            <p className="font-display text-[24px] font-black leading-tight">{chef.nome}</p>
            <p className="text-[13.5px] font-bold text-petroleo/55">{chef.curto}</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {chef.marcos.map(([n, t]) => (
            <div key={n} className="rounded-xl bg-teal-bg px-1.5 py-2.5">
              <p className="font-display text-[20px] font-black leading-none text-teal-escuro">{n}</p>
              <p className="mt-1 text-[11.5px] font-bold leading-tight text-petroleo/60">{t}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-petroleo/75">
          {chef.historia.map((p, i) => (
            <p key={i}>{negrito(p)}</p>
          ))}
        </div>
        <blockquote className="mt-4 rounded-2xl bg-teal-bg p-4 font-display text-[16.5px] font-black leading-snug text-teal-escuro">“{chef.citacao}”</blockquote>
        <p className="mt-2 text-right font-display text-[15px] font-black text-petroleo/70">{chef.nome}</p>
      </div>
    </div>
  );
}
