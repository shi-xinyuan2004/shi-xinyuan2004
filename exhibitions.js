(() => {
  'use strict';
  const {t} = window.PhotographySite;
  const links = [...document.querySelectorAll('[data-exhibition-photo]')];
  const dialog = document.getElementById('event-lightbox');
  const image = document.getElementById('event-lightbox-image');
  const title = document.getElementById('event-lightbox-title');
  const counter = document.getElementById('event-lightbox-counter');
  const closeButton = dialog.querySelector('.lightbox-close');
  let activeLinks = [];
  let index = 0;
  let opener = null;

  function render() {
    const link = activeLinks[index];
    if (!link) return;
    const caption = t(link.dataset.captionKey);
    image.src = link.href;
    image.alt = caption;
    title.textContent = caption;
    counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(activeLinks.length).padStart(2, '0')}`;
    counter.setAttribute('aria-label', t('viewer.counter', {current: index + 1, total: activeLinks.length}));
  }

  function move(step) {
    index = (index + step + activeLinks.length) % activeLinks.length;
    render();
  }

  links.forEach(link => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    activeLinks = [...link.closest('.exhibition-grid').querySelectorAll('[data-exhibition-photo]')];
    index = activeLinks.indexOf(link);
    opener = link;
    render();
    dialog.showModal();
    document.body.classList.add('viewer-open');
    closeButton.focus({preventScroll: true});
  }));
  closeButton.addEventListener('click', () => dialog.close());
  dialog.querySelector('.lightbox-prev').addEventListener('click', () => move(-1));
  dialog.querySelector('.lightbox-next').addEventListener('click', () => move(1));
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('viewer-open');
    opener?.focus({preventScroll: true});
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
  });
  document.addEventListener('portfolio:languagechange', () => { if (dialog.open) render(); });
})();
