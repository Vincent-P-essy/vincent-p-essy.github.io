'use strict';
const occasion = document.getElementById('occasion');
const budget = document.getElementById('budget');
const bouquets = document.querySelectorAll('.collection article');
function applyFilters() {
  let total = 0;
  bouquets.forEach(item => {
    const matches = !occasion.value || item.dataset.events.split(' ').includes(occasion.value);
    item.hidden = !matches || (budget.value !== '' && Number(item.dataset.price) > Number(budget.value));
    if (!item.hidden) total++;
  });
  document.getElementById('count').textContent = total === 0
    ? 'Aucun bouquet pour ces critères. Essayez un budget plus élevé ou une autre occasion.'
    : total + (total === 1 ? ' bouquet disponible' : ' bouquets disponibles');
}
occasion.addEventListener('change', applyFilters);
budget.addEventListener('change', applyFilters);
document.getElementById('clear').addEventListener('click', () => {
  occasion.value = '';
  budget.value = '';
  applyFilters();
  occasion.focus();
});
applyFilters();
