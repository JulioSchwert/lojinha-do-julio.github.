const caminho = window.location.pathname;
const arquivo = caminho.split('/').pop();

let idAtual = 0;
if (arquivo === 'camiseta.html') idAtual = 1;
if (arquivo === 'caneca.html') idAtual = 2;
if (arquivo === 'adesivo.html') idAtual = 3;

const botao = document.getElementById('botao-adicionar');
const mensagem = document.getElementById('mensagem');

botao.addEventListener('click', function () {
  adicionarAoCarrinho(idAtual);
  mensagem.textContent = 'Produto adicionado ao carrinho! ✅';
});