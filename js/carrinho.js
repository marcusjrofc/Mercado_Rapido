/*
 * RESPONSABILIDADE: Tela do carrinho de compras
 * Depende de: js/dados.js
 */

const listaCarrinhoEl = document.getElementById("itens-carrinho");
const valorTotalEl = document.getElementById("valor-total");
const btnIrPagamento = document.getElementById("btn-ir-pagamento");

function atualizarResumo(carrinho) {
  const total = carrinho.reduce((acumulador, item) => {
    const preco = Number(item.preco) || 0;
    const qtd = Number(item.quantidade) || 1;
    return acumulador + preco * qtd;
  }, 0);

  valorTotalEl.textContent = formatarMoeda(total);

  if (carrinho.length === 0) {
    btnIrPagamento.classList.add("desabilitado");
    btnIrPagamento.setAttribute("aria-disabled", "true");
  } else {
    btnIrPagamento.classList.remove("desabilitado");
    btnIrPagamento.removeAttribute("aria-disabled");
  }
}

function renderizarCarrinho() {
  const carrinho = lerCarrinho();
  listaCarrinhoEl.innerHTML = "";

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

    const visualHtml = item.imagem
      ? `<img src="${item.imagem}" alt="${item.nome}" class="item-img">`
      : `<div class="item-emoji" aria-hidden="true">${item.emoji || "🛒"}</div>`;

    const card = document.createElement("article");
    card.className = "item-carrinho";

    card.innerHTML = `
      <div class="item-info">
        ${visualHtml}
        <div class="item-detalhes">
          <h3>${item.nome || "Produto"}${item.unidade ? ` (${item.unidade})` : ""}</h3>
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

listaCarrinhoEl.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");
  if (!botao) return;

  const acao = botao.dataset.acao;
  const index = Number(botao.dataset.index);
  const carrinho = lerCarrinho();

  if (!carrinho[index]) return;

  if (acao === "aumentar") {
    carrinho[index].quantidade = (Number(carrinho[index].quantidade) || 1) + 1;
  } else if (acao === "diminuir") {
    const qtdAtual = Number(carrinho[index].quantidade) || 1;
    if (qtdAtual > 1) {
      carrinho[index].quantidade = qtdAtual - 1;
    } else {
      carrinho.splice(index, 1);
    }
  } else if (acao === "remover") {
    carrinho.splice(index, 1);
  }

  salvarCarrinho(carrinho);
  renderizarCarrinho();
});

btnIrPagamento.addEventListener("click", (evento) => {
  if (btnIrPagamento.classList.contains("desabilitado")) {
    evento.preventDefault();
  }
});

document.addEventListener("DOMContentLoaded", renderizarCarrinho);