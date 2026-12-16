function pegarCarrinho() {
  const texto = localStorage.getItem('carrinho');
  if (texto) {
    return JSON.parse(texto);
  }
  return [];
}

function salvarCarrinho(carrinho) {
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

function adicionarAoCarrinho(idProduto) {
  const carrinho = pegarCarrinho();
  const produto = produtos[idProduto];

  let achei = false;
  for (let i = 0; i < carrinho.length; i++) {
    if (carrinho[i].id === idProduto) {
      carrinho[i].quantidade = carrinho[i].quantidade + 1;
      achei = true;
    }
  }

  if (!achei) {
    carrinho.push({
      id: idProduto,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: 1
    });
  }

  salvarCarrinho(carrinho);
  atualizarContador();
}

function removerDoCarrinho(idProduto) {
  let carrinho = pegarCarrinho();
  carrinho = carrinho.filter(function (item) {
    return item.id !== idProduto;
  });
  salvarCarrinho(carrinho);
  atualizarContador();
}

function calcularTotal() {
  const carrinho = pegarCarrinho();
  let total = 0;
  for (let i = 0; i < carrinho.length; i++) {
    total = total + carrinho[i].preco * carrinho[i].quantidade;
  }
  return total;
}

function atualizarContador() {
  const carrinho = pegarCarrinho();
  let quantidade = 0;
  for (let i = 0; i < carrinho.length; i++) {
    quantidade = quantidade + carrinho[i].quantidade;
  }

  const elemento = document.getElementById('contador-carrinho');
  if (elemento) {
    elemento.textContent = quantidade;
  }
}

atualizarContador();