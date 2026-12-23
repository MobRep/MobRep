// Ajakan pasang aplikasi (PWA)
(() => {
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;
  let evt = null, bar = null;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const close = () => { if (bar) bar.remove(); bar = null; };
  function show(text, canInstall) {
    close();
    bar = document.createElement('div');
    bar.setAttribute('role', 'status');
    bar.style.cssText = 'position:fixed;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top));z-index:30;max-width:496px;margin:auto;display:flex;gap:8px;align-items:center;padding:12px;border-radius:16px;background:#1c1b19;color:#fffcf8;font:14px system-ui,sans-serif';
    bar.innerHTML = '<span style="flex:1"></span>';
    bar.firstChild.textContent = text;
    const add = (label, fn) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn'; b.textContent = label; b.onclick = fn; bar.appendChild(b);
    };
    if (canInstall) add('Pasang', async () => { close(); evt.prompt(); await evt.userChoice; evt = null; });
    add('Nanti', close);
    document.body.appendChild(bar);
  }
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); evt = e;
    const go = () => show('Pasang aplikasi ini di HP atau PC Anda', true);
    document.body ? go() : addEventListener('DOMContentLoaded', go);
  });
  addEventListener('appinstalled', close);
  // Desktop: kalau browser tidak memunculkan ajakan, beri petunjuk manual
  if (!ios && !/android/i.test(navigator.userAgent) && window === top) setTimeout(() => {
    if (!evt && !bar) show('Untuk memasang di PC: buka di Chrome atau Edge, klik ikon pasang di ujung kolom alamat atau menu ⋮', false);
  }, 4000);
  if (ios) addEventListener('DOMContentLoaded', () => show('Untuk memasang: tekan Bagikan, lalu “Tambahkan ke Layar Utama”', false));
})();
