// Tela de pagamento e retirada (Alexandre)
// Combinar com Sergio (dados.js) e Michael (carrinho): nomes das chaves no localStorage
// e o formato de cada item: { nome, preco, quantidade }.
const CHAVE_CARRINHO = 'carrinho';
const CHAVE_MERCADO = 'mercadoSelecionado';

const carrinho = JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];
const mercado = JSON.parse(localStorage.getItem(CHAVE_MERCADO));

const formatar = (valor) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// 1. Mostrar o resumo do pedido
const lista = document.getElementById('lista-itens');
carrinho.forEach((item) => {
  const li = document.createElement('li');
  li.textContent = `${item.quantidade}x ${item.nome}`; // textContent evita injetar HTML
  const preco = document.createElement('span');
  preco.textContent = formatar(item.preco * item.quantidade);
  li.appendChild(preco);
  lista.appendChild(li);
});

const total = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
document.getElementById('valor-total').textContent = formatar(total);
if (mercado) document.getElementById('nome-mercado').textContent = mercado.nome;

const erro = document.getElementById('erro');
if (carrinho.length === 0) {
  lista.innerHTML = '<li>Seu carrinho está vazio.</li>';
  document.querySelector('#form-pagamento button').disabled = true;
}

// 2. Confirmar: validar pagamento, gerar código e limpar o carrinho
document.getElementById('form-pagamento').addEventListener('submit', (evento) => {
  evento.preventDefault();
  const pagamento = document.querySelector('input[name="pagamento"]:checked');
  if (!pagamento) {
    erro.textContent = 'Escolha uma forma de pagamento.';
    return;
  }

  // shortcut: código aleatório só no navegador, pode repetir; num sistema real viria do servidor
  const codigo = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, '0');

  document.getElementById('codigo-retirada').textContent = codigo;
  document.getElementById('info-pagamento').textContent =
    `Pagamento: ${pagamento.value} · Total: ${formatar(total)}`;
  localStorage.removeItem(CHAVE_CARRINHO);

  document.getElementById('etapa-pagamento').hidden = true;
  document.getElementById('etapa-codigo').hidden = false;
});
