function mostrarCarrinho() {
  const carrinho = pegarCarrinho();
  const lista = document.getElementById('lista-carrinho');
  const vazio = document.getElementById('carrinho-vazio');
  const totalEl = document.getElementById('valor-total');

  lista.innerHTML = '';

  if (carrinho.length === 0) {
    vazio.style.display = 'block';
  } else {
    vazio.style.display = 'none';
  }

  for (let i = 0; i < carrinho.length; i++) {
    const item = carrinho[i];

    const li = document.createElement('li');
    li.className = 'item-carrinho';

    li.innerHTML =
      '<span>' + item.nome + ' x' + item.quantidade + '</span>' +
      '<span>R$ ' + (item.preco * item.quantidade).toFixed(2).replace('.', ',') + '</span>';

    const botaoRemover = document.createElement('button');
    botaoRemover.textContent = 'Remover';
    botaoRemover.className = 'botao-remover';
    botaoRemover.addEventListener('click', function () {
      removerDoCarrinho(item.id);
      mostrarCarrinho();
    });

    li.appendChild(botaoRemover);
    lista.appendChild(li);
  }

  totalEl.textContent = calcularTotal().toFixed(2).replace('.', ',');
}

document.getElementById('botao-finalizar').addEventListener('click', function () {
  const carrinho = pegarCarrinho();
  const mensagem = document.getElementById('mensagem-compra');

  if (carrinho.length === 0) {
    mensagem.textContent = 'Seu carrinho está vazio! Adicione algum produto primeiro.';
    return;
  }

  const total = calcularTotal().toFixed(2).replace('.', ',');
  mensagem.textContent =
    'Compra simulada com sucesso! Total: R$ ' + total +
    '. Obrigado por comprar na Lojinha do Júlio! 🎉';

  localStorage.removeItem('carrinho');
  atualizarContador();
  mostrarCarrinho();
});

mostrarCarrinho();