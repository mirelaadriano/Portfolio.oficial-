
// Verifica imagens quebradas e exibe um fallback.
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

  if (image.complete && image.naturalWidth === 0) {
    showFallback();
  } else {
    image.addEventListener('error', showFallback, { once: true });
  }
}

// Envio do formulário pelo EmailJS.
const contactForm = document.querySelector('#form-contato');

if (contactForm) {
  const status = contactForm.querySelector('#contato-status');
  const sendButton = contactForm.querySelector('button[type="submit"]');

  // Verifica se a biblioteca EmailJS foi carregada.
  if (typeof emailjs === 'undefined') {
    status.textContent = 'Erro ao carregar o serviço de envio. Atualize a página.';
  } else {


  // Inicializa o EmailJS
  emailjs.init({
    publicKey: 'c2kY7mZITGwiF7qpo'
  });

 contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      // Impede envio de campos vazios.
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      sendButton.disabled = true;
      sendButton.textContent = 'Enviando...';
      status.textContent = 'Enviando sua mensagem...';

      const fields = new FormData(contactForm);

      // Dados enviados ao template do EmailJS.
      const templateParams = {
        from_name: fields.get('name'),
        reply_to: fields.get('email'),
        subject: fields.get('subject'),
        message: fields.get('message')
      };


    try {
      await emailjs.send(
        'service_ewk9t8o',
        'template_n4qslmr',
        templateParams
      );



      status.textContent = 'Mensagem enviada com sucesso! Obrigada pelo contato. 💙';

        contactForm.reset();

      } catch (error) {
        console.error('Erro ao enviar mensagem:', error);

        status.textContent = 'Não foi possível enviar sua mensagem. Tente novamente.';
      } finally {
        sendButton.disabled = false;
        sendButton.textContent = 'Enviar mensagem';
      }
    });
  }
}