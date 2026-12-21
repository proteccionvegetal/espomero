(() => {
  'use strict';
  const buttons = [...document.querySelectorAll('[data-instalar]')];
  const guide = document.getElementById('esp-install-guide');
  if (!buttons.length || !guide) return;
  let installPrompt;
  const standalone = window.matchMedia('(display-mode: standalone)');
  const setInstalled = (installed) => buttons.forEach(button => {
    const keepVisible = button.dataset?.installStatus !== undefined;
    button.hidden = installed && !keepVisible;
    if (keepVisible) {
      button.disabled = installed;
      button.textContent = installed ? 'Instalada' : 'Instalar';
      button.setAttribute('aria-label', installed ? 'TagoSeed está instalada' : 'Instalar TagoSeed');
    }
  });
  const sync = () => setInstalled(standalone.matches || navigator.standalone === true);
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = undefined;
    setInstalled(true);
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
      if ((await request.userChoice)?.outcome === 'accepted') setInstalled(true);
    } catch {
      showGuide();
    }
  });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./espomero-sw.js', {scope:'./'}).catch(() => {});
})();
