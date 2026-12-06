/*
 * RESPONSABILIDADE: Tela do carrinho de compras
 */

const CHAVE_CARRINHO = 'carrinho'; // Confirme com o Sergio se a chave usada no dados.js é 'carrinho'

const listaCarrinhoEl = document.getElementById('itens-carrinho');
const valorTotalEl = document.getElementById('valor-total');
const btnIrPagamento = document.getElementById('btn-ir-pagamento');

// Lê o carrinho do localStorage
function obterCarrinho() {
  try {
    const dados = localStorage.getItem(CHAVE_CARRINHO);
    return dados ? JSON.parse(dados) : [];
  } catch (erro) {
    console.error('Erro ao ler o carrinho do localStorage:', erro);
    return [];
  }
}

// Salva o carrinho atualizado no localStorage
function salvarCarrinho(carrinho) {
  localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
}

// Formata números para o padrão brasileiro (R$ 0,00)
function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

// Atualiza o valor total e o estado do botão de pagamento
function atualizarResumo(carrinho) {
  const total = carrinho.reduce((acumulador, item) => {
    const preco = Number(item.preco) || 0;
    const qtd = Number(item.quantidade) || 1;
    return acumulador + preco * qtd;
  }, 0);

  valorTotalEl.textContent = formatarMoeda(total);

  if (carrinho.length === 0) {
    btnIrPagamento.classList.add('desabilitado');
    btnIrPagamento.setAttribute('aria-disabled', 'true');
  } else {
    btnIrPagamento.classList.remove('desabilitado');
    btnIrPagamento.removeAttribute('aria-disabled');
  }
}

// Renderiza todos os itens na tela
function renderizarCarrinho() {
  const carrinho = obterCarrinho();
  listaCarrinhoEl.innerHTML = '';

  if (carrinho.length === 0) {
    listaCarrinhoEl.innerHTML = `
      <div class="carrinho-vazio">
        <p>Seu carrinho está vazio no momento.</p>
        <a href="catalogo.html" class="btn-voltar-catalogo">Explorar produtos</a>
      </div>
    `;
    atualizarResumo(carrinho);
    return;
  }

  carrinho.forEach((item, index) => {
    const preco = Number(item.preco) || 0;
    const quantidade = Number(item.quantidade) || 1;
    const subtotal = preco * quantidade;

    const card = document.createElement('article');
    card.className = 'item-carrinho';

    card.innerHTML = `
      <div class="item-info">
        ${item.imagem ? `<img src="${item.imagem}" alt="${item.nome}" class="item-img">` : ''}
        <div class="item-detalhes">
          <h3>${item.nome || 'Produto'}</h3>
          <p class="item-preco-unit">Unitário: ${formatarMoeda(preco)}</p>
          <p class="item-subtotal">Subtotal: <strong>${formatarMoeda(subtotal)}</strong></p>
        </div>
      </div>

      <div class="item-acoes">
        <div class="controle-quantidade">
          <button type="button" class="btn-qtd" data-acao="diminuir" data-index="${index}" aria-label="Diminuir quantidade">-</button>
          <span class="qtd-valor">${quantidade}</span>
          <button type="button" class="btn-qtd" data-acao="aumentar" data-index="${index}" aria-label="Aumentar quantidade">+</button>
        </div>
        <button type="button" class="btn-remover" data-acao="remover" data-index="${index}">Remover</button>
      </div>
    `;

    listaCarrinhoEl.appendChild(card);
  });

  atualizarResumo(carrinho);
}

// Altera quantidade ou remove item usando delegação de eventos
listaCarrinhoEl.addEventListener('click', (evento) => {
  const botao = evento.target.closest('button');
  if (!botao) return;

  const acao = botao.dataset.acao;
  const index = Number(botao.dataset.index);
  const carrinho = obterCarrinho();

  if (!carrinho[index]) return;

  if (acao === 'aumentar') {
    carrinho[index].quantidade = (Number(carrinho[index].quantidade) || 1) + 1;
  } else if (acao === 'diminuir') {
    const qtdAtual = Number(carrinho[index].quantidade) || 1;
    if (qtdAtual > 1) {
      carrinho[index].quantidade = qtdAtual - 1;
    } else {
      carrinho.splice(index, 1); // Remove se chegar a 0
    }
  } else if (acao === 'remover') {
    carrinho.splice(index, 1);
  }

  salvarCarrinho(carrinho);
  renderizarCarrinho();
});

// Impede navegação caso o botão esteja desabilitado
btnIrPagamento.addEventListener('click', (evento) => {
  if (btnIrPagamento.classList.contains('desabilitado')) {
    evento.preventDefault();
  }
});

// Inicializa a tela ao carregar
document.addEventListener('DOMContentLoaded', renderizarCarrinho);