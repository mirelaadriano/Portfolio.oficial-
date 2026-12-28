// Mostra um texto alternativo quando uma imagem não carrega.
for (const image of document.images) {
  const showFallback = () => {
    if (!image.alt) {
      image.hidden = true;
      return;
    }

    const fallback = document.createElement('span');
    fallback.className = `${image.className} image-fallback`.trim();
    fallback.textContent = image.alt;
    image.replaceWith(fallback);
  };

  if (image.complete && image.naturalWidth === 0) showFallback();
  else image.addEventListener('error', showFallback, { once: true });
}

// Ativa o botão de copiar somente na página de contato.
const contactForm = document.querySelector('#form-contato');

if (contactForm) {
  const status = contactForm.querySelector('#contato-status');
  const copyButton = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const fields = new FormData(contactForm);
    const message = `${fields.get('name')} <${fields.get('email')}>\nAssunto: ${fields.get('subject')}\n\n${fields.get('message')}`;

    try {
      await navigator.clipboard.writeText(message);
      status.textContent = 'Mensagem copiada. O site não envia mensagens diretamente.';
    } catch {
      status.textContent = 'Não foi possível copiar. Sua mensagem continua no formulário.';
    }
  });

  copyButton.disabled = false;
}
