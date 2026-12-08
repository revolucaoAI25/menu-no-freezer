import { CheckCircle2, Mail } from 'lucide-react';
import { Logo } from '@/components/Marca';
import { AreaArquivos } from '@/components/AreaArquivos';
import { ARQUIVOS, urlArquivo } from '@/config/entrega';
import { marca } from '@/config/oferta';
import { siteUrl } from '@/lib/entrega';

export const metadata = { title: 'Compra confirmada · Menu no Freezer', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

/**
 * Página para onde a Kiwify manda depois do pagamento (configure em Produto → Página de obrigado: https://SEU-SITE/kit-liberado-7q4x). Endereço difícil de adivinhar de propósito; não linke em lugar nenhum.
 * Mostra os arquivos na hora (o e-mail chega também). Para não mostrar, OBRIGADO_DOWNLOADS=0.
 */
export default function KitLiberado() {
  const mostrar = process.env.OBRIGADO_DOWNLOADS !== '0';
  const href = (id: string) => {
    const a = ARQUIVOS.find((x) => x.id === id);
    return a ? urlArquivo(a, siteUrl()) : '#';
  };
  return (
    <main className="min-h-dvh pb-16">
      <div className="bg-teal pb-10 pt-6 text-white">
        <div className="wrap">
          <Logo claro />
          <CheckCircle2 size={44} className="mt-7 text-suave" />
          <h1 className="mt-3 font-display text-[28px] font-black leading-tight">Compra confirmada! Suas 150 receitas e seu cardápio já são seus</h1>
          <p className="mt-2 text-[16px] leading-relaxed text-white/85">{mostrar ? 'Baixe agora mesmo aqui embaixo.' : ''} Também enviamos tudo para o seu e-mail, com o link da sua área de downloads.</p>
        </div>
      </div>
      <div className="wrap -mt-5 space-y-5">
        <section className="cartao flex gap-3 p-5">
          <Mail size={22} className="mt-0.5 shrink-0 text-laranja" />
          <p className="text-[14.5px] leading-relaxed text-petroleo/75">
            O e-mail <b className="text-petroleo">“Suas 150 receitas + Cardápio… chegaram”</b> chega em alguns minutos. Não achou? Confira o spam e a aba Promoções. Os materiais extras (se você acrescentou algum) chegam em um e-mail separado. Ajuda: {marca.suporte}.
          </p>
        </section>
        {mostrar && <AreaArquivos href={href} grupos={['plano', 'material', 'bonus']} />}
      </div>
    </main>
  );
}
