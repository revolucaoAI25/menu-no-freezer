import { Legal } from '@/components/Legal';
import { garantiaDias, marca } from '@/config/oferta';

export const metadata = { title: 'Termos de uso · Menu no Freezer' };

export default function Termos() {
  return (
    <Legal titulo="Termos de uso">
      <p>O {marca.nome} é um produto digital (arquivos em PDF e materiais online) com cardápios, receitas e guias de organização para uso pessoal. A compra dá direito a baixar, imprimir e usar o material quantas vezes quiser, para uso próprio. Não é permitido revender, compartilhar ou distribuir os arquivos.</p>
      <p>O cardápio é um planejamento de refeições caseiras. Não é dieta, não é prescrição nutricional e não substitui a orientação de nutricionista ou médico. Pessoas com alergias, intolerâncias ou condições de saúde devem seguir a orientação do seu profissional e conferir os ingredientes de cada receita.</p>
      <p>Os valores de economia mostrados no site são cenários ilustrativos, calculados com preços médios. O resultado real depende dos hábitos de cada casa, da região e dos preços do mercado.</p>
      <p>Siga as orientações de higiene, congelamento e reaquecimento do material. Os tempos de conservação são referências para freezer doméstico em bom funcionamento.</p>
      <p>O pagamento é processado pela Kiwify. Você tem {garantiaDias} dias, contados da compra, para pedir o reembolso integral, sem precisar justificar.</p>
      <p>Dúvidas e suporte: {marca.suporte}.</p>
    </Legal>
  );
}
