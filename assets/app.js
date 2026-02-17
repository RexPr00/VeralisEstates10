(() => {
  const burger = document.querySelector('[data-burger]');
  const panel = document.querySelector('[data-mobile-panel]');
  const overlay = document.querySelector('[data-mobile-overlay]');
  const mobileClose = document.querySelector('[data-mobile-close]');

  const modal = document.querySelector('[data-privacy-modal]');
  const modalOpeners = document.querySelectorAll('[data-open-privacy]');
  const modalCloseX = document.querySelector('[data-modal-close-x]');
  const modalCloseBtn = document.querySelector('[data-modal-close]');

  let lastFocused = null;

  function trapFocus(container, event) {
    if (event.key !== 'Tab') return;
    const focusables = container.querySelectorAll('a[href], button:not([disabled]), input, select, [tabindex]:not([tabindex="-1"])');
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openMobileMenu() {
    if (!panel || !overlay) return;
    lastFocused = document.activeElement;
    panel.classList.add('open');
    overlay.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    const first = panel.querySelector('a, button');
    if (first) first.focus();
  }

  function closeMobileMenu() {
    if (!panel || !overlay) return;
    panel.classList.remove('open');
    overlay.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    if (lastFocused) lastFocused.focus();
  }

  function openModal() {
    if (!modal) return;
    lastFocused = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    const first = modal.querySelector('button, a, input, select');
    if (first) first.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (lastFocused) lastFocused.focus();
  }

  burger?.addEventListener('click', openMobileMenu);
  mobileClose?.addEventListener('click', closeMobileMenu);
  overlay?.addEventListener('click', closeMobileMenu);

  panel?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMobileMenu();
    trapFocus(panel, event);
  });

  modalOpeners.forEach((button) => button.addEventListener('click', openModal));
  modalCloseX?.addEventListener('click', closeModal);
  modalCloseBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
      closeMobileMenu();
    }
    if (modal?.classList.contains('open')) trapFocus(modal, event);
  });
})();
