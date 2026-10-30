// Cookie consent, same wording and Google Tag Manager property as the live site.
// Analytics loads only after "Accept" and only on the production domain. Used by the portal and the docs.
(() => {
  const KEY = 'scc-cookie-consent', GTM = 'GTM-MSH9NTC5', HOST = 'supercomputing.tue.nl';
  const PRIVACY = 'https://www.tue.nl/en/our-university/about-the-university/support-services/library-and-information-services/privacy';
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch {} };

  function loadAnalytics() {
    if (location.hostname !== HOST || window.dataLayer) return;
    window.dataLayer = [{ 'gtm.start': Date.now(), event: 'gtm.js' }];
    const s = document.createElement('script');
    s.async = true; s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM}`;
    document.head.append(s);
  }
  function clearAnalytics() {
    for (const c of document.cookie.split(';')) {
      const name = c.split('=')[0].trim();
      if (/^(_ga|_gid|_gat)/.test(name)) for (const domain of [location.hostname, `.${location.hostname}`, '.tue.nl'])
        document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
    }
  }
  function show() {
    document.getElementById('scc-consent')?.remove();
    const phone = innerWidth < 896 && document.getElementById('menu');
    const el = document.createElement('div');
    el.id = 'scc-consent'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Cookie settings');
    el.style.cssText = `position:fixed;z-index:60;left:1rem;right:1rem;bottom:${phone ? 'calc(4.5rem + env(safe-area-inset-bottom))' : '1rem'};max-width:30rem;margin-left:auto;padding:1.1rem;border:1px solid rgb(255 255 255/.16);border-radius:.8rem;background:#12161c;color:#f2f4f6;font:400 .94rem/1.5 Lato,system-ui,sans-serif;box-shadow:0 20px 60px rgb(0 0 0/.6)`;
    el.innerHTML = `<strong style="display:block;margin-bottom:.25rem;color:#fff;font-size:1.02rem">Our website uses cookies</strong>
      We use cookies to measure how our website is used, so we can keep improving it. You can accept or reject these cookies. <a href="${PRIVACY}" target="_blank" rel="noopener" style="color:#ff6b6b;text-decoration:underline">Privacy</a>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem;margin-top:.8rem"></div>`;
    const row = el.querySelector('div');
    for (const [label, value] of [['Reject', 'rejected'], ['Accept', 'accepted']]) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = label;
      b.style.cssText = 'min-height:2.75rem;border:1px solid rgb(255 255 255/.3);border-radius:.5rem;background:#1a2029;color:#fff;font:700 .9rem Lato,system-ui,sans-serif;cursor:pointer';
      b.onclick = () => { const had = read() === 'accepted'; save(value); el.remove(); if (value === 'accepted') loadAnalytics(); else if (had) { clearAnalytics(); location.reload(); } };
      row.append(b);
    }
    document.body.append(el);
  }
  const init = () => { const v = read(); if (v === 'accepted') loadAnalytics(); else if (!v) show(); };
  document.addEventListener('click', (e) => { if (e.target.closest?.('[data-cookie-settings]')) show(); });
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
