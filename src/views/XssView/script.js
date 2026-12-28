const feld = document.querySelector('#name');
const ausgabe = document.querySelector('#ausgabe');

feld.addEventListener('input', () => {
  // zeigt die Eingabe als Text an
  ausgabe.innerHTML = feld.value ? `Hallo, ${feld.value}!` : 'Hallo!';
});
