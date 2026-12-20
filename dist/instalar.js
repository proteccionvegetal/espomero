(() => {
  'use strict';
  const buttons = [...document.querySelectorAll('[data-instalar]')];
  const guide = document.getElementById('esp-install-guide');
  if (!buttons.length || !guide) return;
  let installPrompt;
  const standalone = window.matchMedia('(display-mode: standalone)');
  const sync = () => buttons.forEach(button => { button.hidden = standalone.matches || navigator.standalone === true; });
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = undefined;
    buttons.forEach(button => { button.hidden = true; });
    if (guide.open) guide.close();
  });
  standalone.addEventListener?.('change', sync);
  sync();
  const showGuide = () => { if (!guide.open && typeof guide.showModal === 'function') guide.showModal(); };
  for (const button of buttons) button.addEventListener('click', async () => {
    if (!installPrompt) return showGuide();
    const request = installPrompt;
    installPrompt = undefined;
    try {
      await request.prompt();
      if ((await request.userChoice)?.outcome === 'accepted') buttons.forEach(item => { item.hidden = true; });
    } catch {
      showGuide();
    }
  });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./espomero-sw.js', {scope:'./'}).catch(() => {});
})();
