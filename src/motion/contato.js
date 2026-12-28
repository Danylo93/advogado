// A ficha de contato: confere os campos (o erro aparece no campo e some quando a pessoa volta a digitar) e monta a
// mensagem. O site não guarda nem envia dado nenhum: a mensagem sai pela conversa da própria pessoa. No WhatsApp ela
// já vai escrita no link; no Instagram, que não aceita texto no link, é copiada para colar.
import { WHATSAPP, linkConversa } from '../contatos.js';

export function contato(ficha) {
  if (!ficha) return;
  const [nome, assunto, caso] = ['#f-nome', '#f-assunto', '#f-caso'].map((s) => ficha.querySelector(s));
  const ok = ficha.querySelector('.ficha__ok'), aviso = ok.querySelector('.ficha__aviso');
  const previa = ok.querySelector('.ficha__previa'), abre = ok.querySelector('.ficha__abre');
  const regras = [
    [nome, () => nome.value.trim().length >= 2],
    [caso, () => caso.value.trim().length >= 5],
  ];
  const marca = (campo, erro) => {
    const caixa = campo.closest('.campo'), texto = caixa.querySelector('.campo__erro');
    caixa.classList.toggle('tem-erro', erro);
    campo.setAttribute('aria-invalid', String(erro));
    if (erro) campo.setAttribute('aria-describedby', texto.id); else campo.removeAttribute('aria-describedby');
    texto.hidden = !erro;
  };
  // o campo precisa de um placeholder (vazio) para o CSS saber que foi preenchido
  ficha.querySelectorAll('input, textarea').forEach((c) => { if (!c.placeholder) c.placeholder = ' '; });
  regras.forEach(([campo]) => campo.addEventListener('input', () => marca(campo, false)));

  ficha.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    let primeiro = null;
    for (const [campo, vale] of regras) {
      const erro = !vale();
      marca(campo, erro);
      if (erro && !primeiro) primeiro = campo;
    }
    if (primeiro) { primeiro.focus(); return; }
    const texto = `Olá, Vinícius. Meu nome é ${nome.value.trim()}.\nAssunto: ${assunto.value}.\n\n${caso.value.trim()}`;
    const copiou = WHATSAPP ? false : await navigator.clipboard?.writeText(texto).then(() => true, () => false);
    aviso.textContent = WHATSAPP
      ? 'Sua mensagem está pronta. Falta só enviar.'
      : copiou ? 'Mensagem copiada. Abra a conversa e cole.' : 'Copie a mensagem abaixo e cole na conversa.';
    previa.textContent = texto;
    abre.href = linkConversa(texto);
    ficha.classList.add('enviada');
    ok.hidden = false;
    abre.focus({ preventScroll: true });
  });
  ok.querySelector('.ficha__volta').addEventListener('click', () => {
    ficha.classList.remove('enviada');
    ok.hidden = true;
    caso.focus({ preventScroll: true });
  });
}
