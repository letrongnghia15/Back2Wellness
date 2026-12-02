{
  // Mobile nav toggle
  const t = document.querySelector('.navtoggle');
  const n = document.querySelector('nav.main');
  if (t && n) {
    t.addEventListener('click', () => {
      const open = n.classList.toggle('open');
      t.setAttribute('aria-expanded', String(open));
      t.textContent = open ? 'Close' : 'Menu';
    });
    n.addEventListener('click', e => { if (e.target.closest('a')) { n.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); t.textContent = 'Menu'; } });
  }

  // Footer year
  for (const y of document.querySelectorAll('[data-year]')) y.textContent = new Date().getFullYear();

  // Contact form: until a real form endpoint is set, don't pretend to send.
  const f = document.querySelector('form.contact');
  if (f) {
    f.addEventListener('submit', e => {
      const msg = f.querySelector('.formmsg');
      if (!f.checkValidity()) return;
      if (f.getAttribute('action').includes('REPLACE')) {
        e.preventDefault();
        msg.textContent = 'This form is not connected yet. Please call (425) 741-0600 or book online.';
      }
    });
  }
}
