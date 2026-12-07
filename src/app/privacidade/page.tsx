import { Legal } from '@/components/Legal';
import { marca } from '@/config/oferta';

export const metadata = { title: 'Privacidade · Menu no Freezer' };

export default function Privacidade() {
  return (
    <Legal titulo="Política de privacidade">
      <p>As respostas do quiz ficam apenas no seu navegador, para montar a prévia do seu cardápio. Não pedimos nome, e-mail nem telefone no quiz e não guardamos as suas respostas em nenhum servidor.</p>
      <p>Quando você compra, a Kiwify processa o pagamento e nos envia o seu nome, e-mail e o tipo de cardápio escolhido, usados só para entregar o material por e-mail. Não vendemos nem compartilhamos esses dados.</p>
      <p>Usamos ferramentas de medição de anúncios (Pixel da Meta e Utmify), que podem registrar visitas e cliques de forma agregada. Você pode bloquear cookies nas configurações do seu navegador.</p>
      <p>Para pedir a exclusão dos seus dados ou tirar dúvidas: {marca.suporte}.</p>
    </Legal>
  );
}
