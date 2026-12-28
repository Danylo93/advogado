// OS CONTATOS DO SITE, num lugar só.
// WHATSAPP: só números, com DDI e DDD (ex.: '5511999998888'). Enquanto estiver vazio, todos os botões e a ficha levam
// para a conversa do Instagram; preenchido, passam sozinhos para o WhatsApp.
export const WHATSAPP = '';
export const INSTAGRAM = 'oliveiravinicius.adv';

export const canal = WHATSAPP ? 'WhatsApp' : 'Instagram';
export const linkConversa = (texto = '') =>
  WHATSAPP ? `https://wa.me/${WHATSAPP}${texto ? `?text=${encodeURIComponent(texto)}` : ''}` : `https://ig.me/m/${INSTAGRAM}`;

/** acerta os links marcados com data-conversa e o nome do canal em data-canal */
export function ligaContatos() {
  document.querySelectorAll('[data-conversa]').forEach((a) => { a.href = linkConversa(); });
  document.querySelectorAll('[data-canal]').forEach((s) => { s.textContent = canal; });
}
