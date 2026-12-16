'use strict';
// Premier permis B uniquement. Le supplément est choisi par l’élève.
const gearbox = document.getElementById('boite');
const extraHours = document.getElementById('supplement');
const pace = document.getElementById('rythme');
function showEstimate() {
  const base = Number(gearbox.value);
  const extra = Number(extraHours.value);
  const total = base + extra;
  const weeks = Math.ceil(total / Number(pace.value));
  extraHours.setAttribute('aria-valuetext', extra + ' h supplémentaires');
  document.getElementById('extra-label').textContent = extra + ' h';
  document.getElementById('total').textContent = total + ' h de conduite';
  document.getElementById('detail').textContent =
    base + ' h de base + ' + extra + ' h supplémentaires. Comptez environ ' +
    weeks + ' semaines à ce rythme (exemple).';
}
[gearbox, extraHours, pace].forEach(field => field.addEventListener('input', showEstimate));
showEstimate();
