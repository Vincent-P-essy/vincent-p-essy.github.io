'use strict';
const modal = document.querySelector('dialog'), frame = document.querySelector('iframe');
document.querySelector('#close').onclick = () => modal.close();
modal.onclose = () => frame.removeAttribute('src');
document.querySelectorAll('article').forEach(card => {
 const url = card.querySelector('a').href, copy = card.querySelector('.copy');
 card.querySelector('.preview').onclick = () => {
    document.querySelector('#titre').textContent = card.querySelector('h2').textContent;
    frame.src = url;
    modal.showModal();
 };
 copy.setAttribute('aria-live','polite');
 copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(url);
      copy.textContent = 'Lien copié !';
      setTimeout(() => copy.textContent = 'Copier le lien', 2400);
    } catch {
      const field = card.querySelector('input') || document.createElement('input');
      field.readOnly = true;
      field.setAttribute('aria-label','Lien du site à copier');
      field.value = url;
      card.append(field);
      field.select();
    }
 };
});
