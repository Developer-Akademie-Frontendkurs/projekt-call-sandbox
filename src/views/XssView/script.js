const searchTerm = document.getElementById('search-term');
const searchOutput = document.getElementById('search-output');
const nameInput = document.getElementById('name');
const nameOutput = document.getElementById('name-output');
const safeNameInput = document.getElementById('safe-name');
const safeNameOutput = document.getElementById('safe-name-output');

searchTerm.addEventListener('input', () => {
  searchOutput.innerText = searchTerm.value ? `Du hast nach ${searchTerm.value} gesucht.` : 'Du hast noch nichts gesucht!';
});

nameInput.addEventListener('input', () => {
  nameOutput.innerHTML = nameInput.value ? `Dein Name ist: ${nameInput.value}.` : 'Du hast noch keinen Namen eingegeben!';
});

function encodeHtml(text) {
  return text
    .replaceAll('&', '&amp;') // muss zuerst kommen!
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

safeNameInput.addEventListener('input', () => {
  safeNameOutput.innerHTML = safeNameInput.value ? `Dein Name ist: ${encodeHtml(safeNameInput.value)}.` : 'Du hast noch keinen Namen eingegeben!';
});
