const titulos = document.querySelectorAll('.titulo');

titulos.forEach(titulo => {
  titulo.addEventListener('click', () => {
    const conteudo = titulo.nextElementSibling;
    conteudo.classList.toggle('show');
  });
});
