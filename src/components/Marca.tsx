import Image from 'next/image';
import {
  AlertTriangle, BatteryLow, Beef, Bike, Box, Brain, CalendarDays, Carrot, ChefHat, Check, Clock, Drumstick, Dumbbell, Heart, Home,
  Leaf, Salad, Snowflake, Soup, Sparkles, Sprout, User, Users, UsersRound, Wallet, Wheat, CookingPot, type LucideIcon,
} from 'lucide-react';

/** Logo: ícone oficial (recortado da identidade) + nome em Nunito, como na marca. */
export function Logo({ tamanho = 34, claro = false, className = '' }: { tamanho?: number; claro?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Image src="/img/marca/icone-sm.png" alt="" width={Math.round(tamanho * 1.48)} height={tamanho} priority />
      <span className="flex flex-col font-display font-black leading-[.86] tracking-[-.02em]" style={{ fontSize: tamanho * 0.5 }}>
        <span className={claro ? 'text-white' : 'text-petroleo'}>Menu no</span>
        <span className={claro ? 'text-suave' : 'text-teal'}>Freezer</span>
      </span>
    </span>
  );
}

export const ICONES: Record<string, LucideIcon> = {
  user: User, users: Users, family: UsersRound, home: Home, wallet: Wallet, clock: Clock, leaf: Leaf, brain: Brain, check: Check,
  bike: Bike, alert: AlertTriangle, pot: CookingPot, salad: Salad, dumbbell: Dumbbell, sparkles: Sparkles, drumstick: Drumstick,
  beef: Beef, wheat: Wheat, soup: Soup, box: Box, carrot: Carrot, calendar: CalendarDays, battery: BatteryLow, sprout: Sprout,
  chef: ChefHat, heart: Heart, snow: Snowflake,
};

/** Pote etiquetado da marca (como nas aplicações: nome do prato, data e validade). */
export function Pote({ prato, data = '15/03', validade = '3 meses', cor = 'laranja', className = '' }: { prato: string; data?: string; validade?: string; cor?: 'laranja' | 'verde' | 'vermelho' | 'creme'; className?: string }) {
  const comida = { laranja: 'from-[#F6B26B] to-[#E07A2E]', verde: 'from-[#BFD99E] to-[#6FA35A]', vermelho: 'from-[#E9805F] to-[#B94A33]', creme: 'from-[#F7E3B8] to-[#E2B977]' }[cor];
  return (
    <div className={`relative rounded-[16px] border-2 border-white/80 bg-gradient-to-br ${comida} p-2 shadow-suave ${className}`}>
      <div className="absolute inset-x-1 -top-1.5 h-3 rounded-t-[12px] bg-white/70" />
      <div className="relative mx-auto mt-2 flex items-center gap-2 rounded-xl bg-white px-2.5 py-1.5 shadow-cartao">
        <Image src="/img/marca/icone-sm.png" alt="" width={28} height={19} />
        <div className="min-w-0">
          <p className="truncate font-display text-[12.5px] font-black leading-tight text-petroleo">{prato}</p>
          <p className="flex items-center gap-1.5 text-[10px] font-bold text-petroleo/60">
            <span>{data}</span>
            <Snowflake size={10} className="text-teal" />
            <span>{validade}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
