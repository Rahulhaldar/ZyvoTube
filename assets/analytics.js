(() => {
  'use strict';

  // Reveal animations cleanly on scroll without blocking initial above-the-fold LCP
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('show');
            io.unobserve(e.target);
          }
        }
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
      for (const el of reveals) io.observe(el);
    } else {
      for (const el of reveals) el.classList.add('show');
    }
  }

  // Optional GA4 loader: activates only when a valid G-XXXXXXXXXX ID is configured in <meta name="ga4-id">
  const gaMeta = document.querySelector('meta[name="ga4-id"]');
  const gaId = gaMeta ? gaMeta.content.trim() : '';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  if (/^G-[A-Z0-9]{6,}$/i.test(gaId)) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', gaId, { anonymize_ip: true });
  }

  // Track primary CTA & download interactions via event delegation
  document.addEventListener('click', (ev) => {
    const target = ev.target.closest('a[data-track], button[data-track]');
    if (!target) return;
    const action = target.getAttribute('data-track');
    if (action === 'copy-sha256') {
      const codeEl = document.getElementById('apk-sha256');
      if (codeEl && navigator.clipboard) {
        navigator.clipboard.writeText(codeEl.textContent.trim()).then(() => {
          const prev = target.textContent;
          target.textContent = 'Copied SHA-256';
          setTimeout(() => { target.textContent = prev; }, 2000);
        }).catch(() => {});
      }
    }
    if (/^G-[A-Z0-9]{6,}$/i.test(gaId)) {
      gtag('event', 'cta_click', { event_label: action });
    }
  });
})();
