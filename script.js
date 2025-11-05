// simple script: mobile nav toggle and year + form status handling
document.addEventListener('DOMContentLoaded', function () {
  // set year in footers
  const yrs = new Date().getFullYear();
  ['year','year2','year3','year4','year5'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = yrs;
  });

  // mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', (!expanded).toString());
      if (nav.hasAttribute('hidden')) nav.removeAttribute('hidden');
      else nav.setAttribute('hidden','');
    });
  }

  // contact form small UX
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      const status = document.getElementById('form-status');
      status.textContent = 'Sending…';
      // real submission will happen via form action. if we want AJAX, implement fetch to the endpoint.
      // Show success message after a short delay (for demo)
      setTimeout(() => {
        status.textContent = 'If this were connected, your message would be sent. Configure a form endpoint to receive messages.';
      }, 1000);
    });
  }
});
