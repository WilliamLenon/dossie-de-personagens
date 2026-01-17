// Ano corrente fixo do universo
const CURRENT_YEAR = 1944;

// Atualiza o ano no topo
document.querySelectorAll('[data-current-year]').forEach(el => {
  // se for atributo data-current-year em artigo, mantém
  if (el.tagName !== 'ARTICLE') el.textContent = String(CURRENT_YEAR);
});

function updateCardAge(card){
  const birthInput = card.querySelector('input.birth');
  const ageOut = card.querySelector('output.age');
  const birthYear = parseInt(birthInput.value, 10);

  if (!Number.isFinite(birthYear)){
    ageOut.textContent = '—';
    return;
  }
  const age = CURRENT_YEAR - birthYear;
  ageOut.textContent = (age >= 0) ? String(age) : '—';
}

// Liga automaticamente em todos os cards
document.querySelectorAll('.personagem').forEach(card => {
  const birthInput = card.querySelector('input.birth');
  updateCardAge(card);

  birthInput.addEventListener('input', () => updateCardAge(card));
});
