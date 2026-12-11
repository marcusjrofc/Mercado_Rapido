/*
 * RESPONSABILIDADE: Tela inicial (busca e escolha do mercado)
 * Depende de: js/dados.js
 */

const listaMercadoEl = document.getElementById("lista-mercados");
const inputBuscaEl = document.getElementById("input-busca-mercado");

function selecionarMercado(mercado) {
    salvarMercadoSelecionado(mercado);
    window.location.href = "pages/catalogo.html";
}

function renderizarMercados(lista) {
    listaMercadoEl.innerHTML = "";

    if (lista.length === 0) {
        listaMercadoEl.innerHTML = `
        <div class="mercados-vazio">
        <p>Nenhum mercado encontrado para a sua busca.</p>
      </div>
        `;
        return;
    }

    lista.forEach((mercado) => {
        const card = document.createElement("div");
        card.className = "card-mercado";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `Escolher ${mercado.nome}`);

        const inicial = mercado.nome.charAt(0).toUpperCase();
    const imagemHtml = mercado.imagem
      ? `<img src="${mercado.imagem}" alt="${mercado.nome}" class="mercado-img">`
      : `<div class="mercado-placeholder" aria-hidden="true">${inicial}</div>`;

    const tempoTexto = mercado.tempoRetirada
      ? `Pronto em ~${mercado.tempoRetirada} min`
      : "Retirada rápida";

    card.innerHTML = `
      ${imagemHtml}
      <div class="mercado-conteudo">
        <h3>${mercado.nome}</h3>
        <p class="mercado-bairro">${mercado.bairro} · ${mercado.distancia}</p>
        <p class="mercado-info">${mercado.endereco}</p>
        <div class="mercado-rodape">
          <span class="mercado-tempo">${tempoTexto}</span>
          <span class="mercado-cta">Ver produtos →</span>
        </div>
      </div>
    `;

    card.addEventListener("click", () => selecionarMercado(mercado));
    card.addEventListener("keydown", (evento) => {
        if(evento.key === "Enter" || evento.key === " "){
            evento.preventDefault();
            selecionarMercado(mercado);
        }
    });

    listaMercadoEl.appendChild(card);
    });
}

function filtrarMercados(termo){
    const busca = normalizarTexto(termo);

    if(!busca){
        renderizarMercados(mercados);
        return;
    }

    const filtrados = mercados.filter((mercado) => {
        const texto = normalizarTexto(`${mercado.nome} ${mercado.bairro} ${mercado.endereco}`);
        return texto.includes(busca);
    });

    renderizarMercados(filtrados);
}

document.addEventListener("DOMContentLoaded", () => {
    renderizarMercados(mercados);

    if(inputBuscaEl){
        inputBuscaEl.addEventListener("input", (evento) => {
            filtrarMercados(evento.target.value);
        });
    }
});