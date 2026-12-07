import { Logo } from '@/components/Marca';
import { AreaArquivos } from '@/components/AreaArquivos';
import { marca } from '@/config/oferta';
import { lerToken } from '@/lib/entrega';

export const metadata = { title: 'Meus arquivos · Menu no Freezer', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function Acesso({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams;
  const a = lerToken(t);

  if (!a) {
    return (
      <main className="wrap min-h-dvh py-10">
        <Logo />
        <h1 className="mt-8 font-display text-[26px] font-black">Link de acesso inválido</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-petroleo/75">
          Use o botão do e-mail que você recebeu depois da compra (assunto “Suas 150 receitas + Cardápio… chegaram”). Não encontrou? Confira o spam e a aba Promoções, ou fale com a gente: <b>{marca.suporte}</b>.
        </p>
      </main>
    );
  }

  const primeiro = (a.n || '').trim().split(/\s+/)[0];
  return (
    <main className="min-h-dvh pb-16">
      <div className="bg-petroleo pb-10 pt-6 text-white">
        <div className="wrap">
          <Logo claro />
          <h1 className="mt-8 font-display text-[28px] font-black leading-tight">{primeiro ? `${primeiro}, aqui está` : 'Aqui está'} o seu Menu no Freezer</h1>
          <p className="mt-2 text-[16px] leading-relaxed text-white/80">Cardápio de 30 dias + 150 receitas + guias + 4 bônus. Esta página fica sempre disponível pelo link do seu e-mail.</p>
        </div>
      </div>
      <div className="wrap -mt-5 space-y-5">
        <section className="cartao p-5">
          <h2 className="font-display text-[17px] font-black">Por onde começar</h2>
          <ol className="mt-3 space-y-2 text-[15px] leading-relaxed text-petroleo/80">
            <li><b className="text-petroleo">1.</b> Abra o seu <b>cardápio</b> e veja a Semana 1.</li>
            <li><b className="text-petroleo">2.</b> Imprima ou salve a <b>lista de compras</b> da semana e vá ao mercado.</li>
            <li><b className="text-petroleo">3.</b> Separe um dia para o primeiro preparo, seguindo o <b>Guia de Preparo Otimizado</b>.</li>
          </ol>
        </section>
        <AreaArquivos href={(id) => `/api/baixar/${id}?t=${encodeURIComponent(t ?? '')}`} bumps={a.b} perfil={a.p} />
        <p className="px-2 text-center text-[13px] leading-relaxed text-petroleo/55">
          Precisa de ajuda? Fale com a gente: {marca.suporte}. Os arquivos são para uso pessoal: não compartilhe este link.
        </p>
      </div>
    </main>
  );
}
