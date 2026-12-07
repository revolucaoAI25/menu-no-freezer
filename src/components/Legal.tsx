import Link from 'next/link';
import { Logo } from './Marca';

export function Legal({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <main className="wrap py-10">
      <Link href="/">
        <Logo />
      </Link>
      <h1 className="mt-8 text-[28px] font-black">{titulo}</h1>
      <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-petroleo/80">{children}</div>
      <p className="mt-10">
        <Link href="/" className="font-bold text-teal underline">
          Voltar para a página
        </Link>
      </p>
    </main>
  );
}
