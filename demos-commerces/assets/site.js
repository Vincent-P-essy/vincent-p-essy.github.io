'use strict';
const get = id => document.getElementById(id);
const menu = get('menu'), nav = get('navigation'), form = document.querySelector('form');
function showMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  get('caption').textContent = open ? 'Fermer' : 'Menu';
}
menu.onclick = () => showMenu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});
document.querySelectorAll('dialog').forEach(panel => {
  panel.querySelector('.close').onclick = () => panel.close();
  panel.onclick = event => {
    if (event.target !== panel) return;
    const rect = panel.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) panel.close();
  };
});
document.querySelectorAll('[data-panel]').forEach(link => {
  link.onclick = event => {
    event.preventDefault();
    get(link.dataset.panel).showModal();
  };
});
// Conserver les anciens favoris des pages Vitrine et leurs ancres.
const previous = document.querySelector('[data-legacy]');
if (previous) {
  const oldId = location.hash.slice(1);
  const target = Array.from(document.links).find(link => link.hash === location.hash && link.pathname !== location.pathname);
  if (oldId && target && !get(oldId)) location.replace(target.href);
}

if (form) {
  const choice = get('choice');
  const requested = new URLSearchParams(location.search).get('choix');
  if (requested && Array.from(choice.options).some(option => option.value === requested)) {
    choice.value = requested;
  }
  document.querySelectorAll('[data-choice]').forEach(link => {
    link.onclick = () => {
      get('choice').value = link.dataset.choice;
      get('result').textContent = '';
    };
  });
  const date = get('date');
  if (date) {
    const now = new Date();
    date.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  form.addEventListener('input', () => get('result').textContent = '');
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.reset();
    get('result').textContent = form.dataset.confirm;
    get('result').focus();
  });
}
