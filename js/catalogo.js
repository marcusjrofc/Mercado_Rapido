/*
 * RESPONSABILIDADE: Catálogo de produtos do mercado selecionado
 * Depende de: js/dados.js
 */

function iniciarCatalogo() {
  const $ = (id) => document.getElementById(id);

  const el = {
    nomeMercado: $("nome-mercado-selecionado"),
    detalhes: $("detalhes-mercado"),
    linkCarrinho: $("link-carrinho"),
    toast: $("toast"),
    busca: $("input-busca-produto"),
    categorias: $("categorias-container"),
    contadorResultados: $("contador-resultados"),
    ordenacao: $("select-ordenacao"),
    lista: $("lista-produtos"),
    vazio: $("estado-vazio"),
    limpar: $("btn-limpar-filtros"),
  };

  // Se não houver mercado selecionado, volta para a tela inicial
  const mercadoAtual = lerMercadoSelecionado();
  if (!mercadoAtual) {
    window.location.href = "../index.html";
    return;
  }

  const produtosAtuais = produtosDoMercado(mercadoAtual.id);
  const estado = { busca: "", categoria: "Todos", ordem: "relevancia" };
  let temporizadorToast;

  // Cabeçalho com os dados do mercado escolhido
  el.nomeMercado.textContent = mercadoAtual.nome;
  const infoPartes = [mercadoAtual.bairro, mercadoAtual.endereco];
  if (mercadoAtual.tempoRetirada) {
    infoPartes.push(`Pronto em ~${mercadoAtual.tempoRetirada} min`);
  }
  el.detalhes.textContent = infoPartes.filter(Boolean).join(" · ");

  function mostrarToast(mensagem) {
    el.toast.textContent = mensagem;
    el.toast.classList.add("mostrar");
    clearTimeout(temporizadorToast);
    temporizadorToast = setTimeout(() => el.toast.classList.remove("mostrar"), 2000);
  }

  function renderizarCategorias() {
    const nomes = ["Todos", ...new Set(produtosAtuais.map((p) => p.categoria))];
    el.categorias.innerHTML = nomes
      .map((nome) => `
        <button type="button"
                class="btn-categoria${nome === estado.categoria ? " ativa" : ""}"
                data-categoria="${nome}"
                aria-pressed="${nome === estado.categoria}">
          ${nome}
        </button>`)
      .join("");
  }

  function filtrarProdutos() {
    const termo = normalizarTexto(estado.busca);

    const lista = produtosAtuais.filter((p) => {
      const categoriaOk = estado.categoria === "Todos" || p.categoria === estado.categoria;
      const buscaOk = !termo || normalizarTexto(`${p.nome} ${p.descricao || ""} ${p.categoria}`).includes(termo);
      return categoriaOk && buscaOk;
    });

    switch (estado.ordem) {
      case "menor-preco": lista.sort((a, b) => a.preco - b.preco); break;
      case "maior-preco": lista.sort((a, b) => b.preco - a.preco); break;
      case "nome":        lista.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")); break;
    }
    return lista;
  }

  function renderizarProdutos() {
    const lista = filtrarProdutos();

    el.lista.innerHTML = lista
      .map((p) => `
        <article class="card-produto">
          <div class="card-produto__imagem">
            <span class="card-produto__categoria">${p.categoria}</span>
            ${p.imagem
              ? `<img src="${p.imagem}" alt="${p.nome}">`
              : `<span aria-hidden="true">${p.emoji || "🛒"}</span>`}
          </div>
          <div class="card-produto__corpo">
            <h3 class="card-produto__nome">${p.nome}</h3>
            ${p.descricao ? `<p class="card-produto__descricao">${p.descricao}</p>` : ""}
            ${p.unidade ? `<p class="card-produto__unidade">${p.unidade}</p>` : ""}
            <div class="card-produto__rodape">
              <span class="card-produto__preco">${formatarMoeda(p.preco)}</span>
              <button type="button" class="btn-adicionar" data-id="${p.id}">Adicionar</button>
            </div>
          </div>
        </article>`)
      .join("");

    const vazio = lista.length === 0;
    el.vazio.hidden = !vazio;
    el.lista.hidden = vazio;
    el.contadorResultados.textContent = vazio
      ? ""
      : `${lista.length} ${lista.length === 1 ? "produto" : "produtos"}`;
  }

  // Eventos
  let temporizadorBusca;
  el.busca.addEventListener("input", (e) => {
    clearTimeout(temporizadorBusca);
    temporizadorBusca = setTimeout(() => {
      estado.busca = e.target.value;
      renderizarProdutos();
    }, 150);
  });

  el.categorias.addEventListener("click", (e) => {
    const botao = e.target.closest("[data-categoria]");
    if (!botao) return;
    estado.categoria = botao.dataset.categoria;
    renderizarCategorias();
    renderizarProdutos();
  });

  el.ordenacao.addEventListener("change", (e) => {
    estado.ordem = e.target.value;
    renderizarProdutos();
  });

  el.limpar.addEventListener("click", () => {
    estado.busca = "";
    estado.categoria = "Todos";
    estado.ordem = "relevancia";
    el.busca.value = "";
    el.ordenacao.value = "relevancia";
    renderizarCategorias();
    renderizarProdutos();
  });

  el.lista.addEventListener("click", (e) => {
    const botao = e.target.closest(".btn-adicionar");
    if (!botao) return;

    const produto = produtosAtuais.find((p) => p.id === Number(botao.dataset.id));
    if (!produto) return;

    adicionarAoCarrinho(produto);

    el.linkCarrinho.classList.remove("pulsar");
    void el.linkCarrinho.offsetWidth;
    el.linkCarrinho.classList.add("pulsar");
    mostrarToast(`${produto.nome} adicionado ao carrinho`);

    botao.classList.add("adicionado");
    botao.textContent = "Adicionado ✓";
    setTimeout(() => {
      botao.classList.remove("adicionado");
      botao.textContent = "Adicionar";
    }, 1000);
  });

  atualizarContadorCarrinho();
  renderizarCategorias();
  renderizarProdutos();
}

document.addEventListener("DOMContentLoaded", iniciarCatalogo);