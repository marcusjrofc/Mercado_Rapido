/*
 * RESPONSABILIDADE: Tela de pagamento e retirada (Alexandre)
 * Depende de: js/dados.js
 */

function iniciarRetirada() {
  const carrinho = lerCarrinho();
  const mercado = lerMercadoSelecionado();

  const lista = document.getElementById("lista-itens");
  const valorTotalEl = document.getElementById("valor-total");
  const nomeMercadoEl = document.getElementById("nome-mercado");
  const formPagamento = document.getElementById("form-pagamento");
  const botaoConfirmar = formPagamento.querySelector('button[type="submit"]');
  const erro = document.getElementById("erro");

  // 1. Mostrar o resumo do pedido
  if (mercado) {
    const detalhes = [mercado.nome, mercado.endereco].filter(Boolean).join(" · ");
    nomeMercadoEl.textContent = detalhes;
  }

  if (carrinho.length === 0) {
    lista.innerHTML = "<li>Seu carrinho está vazio.</li>";
    botaoConfirmar.disabled = true;
  } else {
    carrinho.forEach((item) => {
      const precoUnit = Number(item.preco) || 0;
      const qtd = Number(item.quantidade) || 1;

      const li = document.createElement("li");

      const nomeSpan = document.createElement("span");
      nomeSpan.textContent = `${qtd}x ${item.nome}`;

      const precoSpan = document.createElement("span");
      precoSpan.textContent = formatarMoeda(precoUnit * qtd);

      li.appendChild(nomeSpan);
      li.appendChild(precoSpan);
      lista.appendChild(li);
    });
  }

  const total = calcularTotalCarrinho();
  valorTotalEl.textContent = formatarMoeda(total);

  // Limpa mensagem de erro assim que o usuário escolhe um pagamento
  formPagamento.addEventListener("change", () => {
    erro.textContent = "";
  });

  // 2. Confirmar: validar pagamento, gerar código e limpar o carrinho
  formPagamento.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (carrinho.length === 0) return;

    const pagamento = document.querySelector('input[name="pagamento"]:checked');
    if (!pagamento) {
      erro.textContent = "Escolha uma forma de pagamento.";
      return;
    }

    const codigo = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, "0");

    document.getElementById("codigo-retirada").textContent = codigo;
    document.getElementById("info-pagamento").textContent =
      `Pagamento: ${pagamento.value} · Total: ${formatarMoeda(total)}`;

    const infoRetiradaEl = document.getElementById("info-retirada");
    if (mercado && infoRetiradaEl) {
      const tempo = mercado.tempoRetirada ? ` · Pronto em ~${mercado.tempoRetirada} min` : "";
      infoRetiradaEl.textContent = `Retirar em: ${mercado.nome} (${mercado.endereco})${tempo}`;
    }

    limparCarrinho();

    document.getElementById("etapa-pagamento").hidden = true;
    document.getElementById("etapa-codigo").hidden = false;
  });
}

document.addEventListener("DOMContentLoaded", iniciarRetirada);