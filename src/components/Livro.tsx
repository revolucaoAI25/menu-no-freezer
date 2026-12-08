import Image from 'next/image';

/**
 * Capa do PDF em formato de e-book 3D (lombada, páginas e sombra), sem moldura.
 * `inclinar` > 0 vira a capa para a direita; < 0 para a esquerda.
 */
export function Livro({
  src,
  alt,
  largura,
  className = '',
  style,
  inclinar = -12,
  prioridade = false,
  proporcao = 907 / 640,
}: {
  src: string;
  alt: string;
  largura: number | string;
  className?: string;
  style?: React.CSSProperties;
  inclinar?: number;
  prioridade?: boolean;
  /** altura ÷ largura da capa (PDF A5 = 1,417; capas da página = 1,25) */
  proporcao?: number;
}) {
  const px = typeof largura === 'number' ? largura : 220;
  const paginasDireita = inclinar <= 0;
  return (
    <div className={className.includes('absolute') ? className : `relative ${className}`} style={{ width: largura, perspective: 1200, ...style }}>
      <div className="relative" style={{ transform: `rotateY(${inclinar}deg)`, transformOrigin: paginasDireita ? 'left center' : 'right center' }}>
        {/* páginas aparecendo do lado oposto à lombada */}
        <div
          aria-hidden
          className={`absolute bottom-[1.2%] top-[1.2%] w-[5%] ${paginasDireita ? '-right-[4%] rounded-r-[3px]' : '-left-[4%] rounded-l-[3px]'}`}
          style={{ background: 'repeating-linear-gradient(90deg,#fff 0 1.4px,#e8e1d5 1.4px 2.8px)', boxShadow: 'inset 0 0 4px rgba(0,0,0,.12)' }}
        />
        <div
          className={`relative overflow-hidden ${paginasDireita ? 'rounded-l-[2px] rounded-r-[5px]' : 'rounded-l-[5px] rounded-r-[2px]'}`}
          style={{ boxShadow: `${paginasDireita ? 10 : -10}px 20px 28px -12px rgba(21,36,48,.5), 0 4px 10px -4px rgba(21,36,48,.3)` }}
        >
          <Image src={src} alt={alt} width={800} height={Math.round(800 * proporcao)} sizes={`${Math.round(px * 1.1)}px`} priority={prioridade} loading={prioridade ? undefined : 'lazy'} className="block h-auto w-full" />
          {/* lombada */}
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-y-0 w-[8%] ${paginasDireita ? 'left-0' : 'right-0'}`}
            style={{ background: `linear-gradient(${paginasDireita ? 90 : 270}deg,rgba(0,0,0,.30),rgba(255,255,255,.25) 32%,rgba(0,0,0,.08) 60%,transparent)` }}
          />
          {/* brilho */}
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(115deg,rgba(255,255,255,.18),transparent 42%)' }} />
        </div>
      </div>
    </div>
  );
}
