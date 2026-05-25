const caixa = document.getElementById('caixa-magica');

document.addEventListener('keydown', (e) => {
  const key = e.key.toUpperCase();

  if (key === 'R') {
    caixa.style.backgroundColor = 'red';
  } else if (key === 'B') {
    caixa.style.backgroundColor = 'blue';
  } else if (key === 'G') {
    caixa.style.backgroundColor = 'green';
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const larguraAtual = parseInt(caixa.style.width) || 300;
    const alturaAtual  = parseInt(caixa.style.height) || 300;
    caixa.style.width  = (larguraAtual + 50) + 'px';
    caixa.style.height = (alturaAtual  + 50) + 'px';
  } else if (e.key === 'Shift') {
    const larguraAtual = parseInt(caixa.style.width) || 300;
    const alturaAtual  = parseInt(caixa.style.height) || 300;
    caixa.style.width  = Math.max(50, larguraAtual - 50) + 'px';
    caixa.style.height = Math.max(50, alturaAtual  - 50) + 'px';
  } else if (e.key === 'Backspace') {
    e.preventDefault();
    caixa.textContent = '';
    return;
  } else {
    caixa.style.backgroundColor = 'white';
  }

  caixa.textContent = e.key === ' ' ? 'SPACE' : e.key.toUpperCase();
});