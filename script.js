document.addEventListener('DOMContentLoaded', () => {
  const botao = document.getElementById('botao-acessibilidade');
  const opcoes = document.getElementById('opcoes-acessibilidade');
  const aumentar = document.getElementById('aumentar-fonte');
  const diminuir = document.getElementById('diminuir-fonte');
  const contraste = document.getElementById('alterna-contraste');

  botao.addEventListener('click', () => {
    botao.classList.toggle('rotacao-botao');
    opcoes.classList.toggle('apresenta-lista');
    botao.setAttribute('aria-expanded', botao.classList.contains('rotacao-botao'));
  });

  let f = 1;
  aumentar.addEventListener('click', () => { f = Math.min(1.6, f + 0.1); document.body.style.fontSize = `${f}rem`; });
  diminuir.addEventListener('click', () => { f = Math.max(0.8, f - 0.1); document.body.style.fontSize = `${f}rem`; });
  contraste.addEventListener('click', () => document.body.classList.toggle('alto-contraste'));
});

// ScrollReveal
ScrollReveal().reveal('#inicio', { delay: 300, distance: '40px', origin: 'bottom' });
ScrollReveal().reveal('#uncharted', { delay: 350, distance: '40px', origin: 'left' });
ScrollReveal().reveal('#galeria', { delay: 350, distance: '40px', origin: 'bottom' });
ScrollReveal().reveal('#contato', { delay: 350, distance: '40px', origin: 'bottom' });
