// As páginas e a navegação funcionam sem JavaScript. Este arquivo só trata falhas de imagem.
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
