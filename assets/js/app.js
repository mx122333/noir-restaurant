const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
if (toggle && nav) toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
});
const demoToggle = document.querySelector('[data-demo-toggle]');
if (demoToggle) demoToggle.addEventListener('click', () => {
  document.body.classList.toggle('demo-visible');
  demoToggle.setAttribute('aria-pressed', String(document.body.classList.contains('demo-visible')));
});
document.querySelectorAll('[data-event]').forEach((element) => element.addEventListener('click', () => {
  const events = JSON.parse(localStorage.getItem('noir-events') || '[]');
  events.push({ name: element.dataset.event, at: new Date().toISOString() });
  localStorage.setItem('noir-events', JSON.stringify(events.slice(-20)));
}));
