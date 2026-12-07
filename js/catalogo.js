/* ==========================================================
   MERCADO RÁPIDO — catalogo.js (arquivo único)
   Dados + funções de apoio + fluxo: bairro → mercado → catálogo
   ========================================================== */

/* ---------- Bairros ---------- */
const BAIRROS = [
  { id: "coroa-do-meio", nome: "Coroa do Meio" },
  { id: "marivan",       nome: "Marivan" },
  { id: "jardins",       nome: "Jardins" },
  { id: "18-do-forte",   nome: "18 do Forte" },
];

/* ---------- Mercados (2 por bairro) ----------
   fatorPreco: multiplica o preço base. Ex.: 0.97 = 3% mais barato.
   Nomes fictícios, para não atribuir preços a lojas reais. */
const MERCADOS = [
  // Coroa do Meio
  { id: "praia-azul",    bairroId: "coroa-do-meio", nome: "Mercadinho Praia Azul",   endereco: "Av. Santos Dumont, 1020",     distancia: "600 m",  tempoRetirada: 10, fatorPreco: 1.03 },
  { id: "super-coroa",   bairroId: "coroa-do-meio", nome: "Super Coroa",             endereco: "Rua Dep. Silvio Teixeira, 85", distancia: "1,1 km", tempoRetirada: 15, fatorPreco: 0.98 },
  // Marivan
  { id: "marivan-popular", bairroId: "marivan",     nome: "Mercado Marivan Popular", endereco: "Rua Min. Geraldo Barreto, 240", distancia: "800 m", tempoRetirada: 15, fatorPreco: 0.97 },
  { id: "atacado-marivan", bairroId: "marivan",     nome: "Atacado Marivan",         endereco: "Av. Tancredo Neves, 1500",    distancia: "1,6 km", tempoRetirada: 20, fatorPreco: 0.95 },
  // Jardins
  { id: "emporio-jardins", bairroId: "jardins",     nome: "Empório Jardins",         endereco: "Rua Pedro Calazans, 310",     distancia: "700 m",  tempoRetirada: 10, fatorPreco: 1.08 },
  { id: "jardins-express", bairroId: "jardins",     nome: "Mercado Jardins Express", endereco: "Av. Ivo do Prado, 575",       distancia: "1,3 km", tempoRetirada: 15, fatorPreco: 1.02 },
  // 18 do Forte
  { id: "mercado-18",    bairroId: "18-do-forte",   nome: "Mercado 18 do Forte",     endereco: "Rua Bahia, 128",              distancia: "500 m",  tempoRetirada: 10, fatorPreco: 1.00 },
  { id: "super-forte",   bairroId: "18-do-forte",   nome: "Super Forte Mais",        endereco: "Av. Rio Branco, 402",         distancia: "1,4 km", tempoRetirada: 20, fatorPreco: 0.96 },
];

/* ---------- Produtos (cesta básica + itens comuns) ----------
   Preços-base estimados com referência ao varejo de Aracaju em 2026
   (cesta DIEESE de Aracaju na faixa de R$ 590–650). São valores de
   exemplo para o app, não uma tabela oficial de nenhum mercado. */
const PRODUTOS_BASE = [
  // Grãos e Cereais
  { id: 1,  nome: "Arroz branco tipo 1",        categoria: "Grãos e Cereais",     unidade: "5 kg",   preco: 26.90, emoji: "🍚", descricao: "Grãos soltos, ideal para o dia a dia." },
  { id: 2,  nome: "Feijão carioca",             categoria: "Grãos e Cereais",     unidade: "1 kg",   preco: 9.49,  emoji: "🫘", descricao: "Tipo 1, cozimento rápido." },
  { id: 3,  nome: "Feijão preto",               categoria: "Grãos e Cereais",     unidade: "1 kg",   preco: 9.99,  emoji: "🫘", descricao: "Perfeito para feijoada." },
  { id: 4,  nome: "Flocão de milho",            categoria: "Grãos e Cereais",     unidade: "500 g",  preco: 2.49,  emoji: "🌽", descricao: "Para o cuscuz nordestino." },

  // Massas e Farinhas
  { id: 5,  nome: "Macarrão espaguete",         categoria: "Massas e Farinhas",   unidade: "500 g",  preco: 4.29,  emoji: "🍝", descricao: "Massa de sêmola com ovos." },
  { id: 6,  nome: "Farinha de mandioca",        categoria: "Massas e Farinhas",   unidade: "1 kg",   preco: 7.99,  emoji: "🌾", descricao: "Crua, tipo 1." },
  { id: 7,  nome: "Farinha de trigo",           categoria: "Massas e Farinhas",   unidade: "1 kg",   preco: 5.49,  emoji: "🌾", descricao: "Tradicional, para bolos e pães." },

  // Óleos e Temperos
  { id: 8,  nome: "Óleo de soja",               categoria: "Óleos e Temperos",    unidade: "900 ml", preco: 7.49,  emoji: "🌻", descricao: "Refinado, garrafa PET." },
  { id: 9,  nome: "Azeite extravirgem",         categoria: "Óleos e Temperos",    unidade: "500 ml", preco: 39.90, emoji: "🫒", descricao: "Acidez máxima de 0,5%." },
  { id: 10, nome: "Sal refinado",               categoria: "Óleos e Temperos",    unidade: "1 kg",   preco: 2.99,  emoji: "🧂", descricao: "Iodado, para todo uso." },
  { id: 11, nome: "Extrato de tomate",          categoria: "Óleos e Temperos",    unidade: "340 g",  preco: 3.99,  emoji: "🍅", descricao: "Concentrado, para molhos." },

  // Mercearia
  { id: 12, nome: "Açúcar cristal",             categoria: "Mercearia",           unidade: "1 kg",   preco: 4.49,  emoji: "🍬", descricao: "Cristal, pacote econômico." },
  { id: 13, nome: "Café torrado e moído",       categoria: "Mercearia",           unidade: "250 g",  preco: 17.90, emoji: "☕", descricao: "Sabor tradicional, torra média." },
  { id: 14, nome: "Biscoito cream cracker",     categoria: "Mercearia",           unidade: "400 g",  preco: 4.49,  emoji: "🍪", descricao: "Crocante, pacote com 3 embalagens." },
  { id: 15, nome: "Sardinha em óleo",           categoria: "Mercearia",           unidade: "125 g",  preco: 6.49,  emoji: "🐟", descricao: "Lata com abertura fácil." },

  // Laticínios e Ovos
  { id: 16, nome: "Leite integral",             categoria: "Laticínios e Ovos",   unidade: "1 L",    preco: 5.49,  emoji: "🥛", descricao: "Longa vida, caixa." },
  { id: 17, nome: "Ovos brancos",               categoria: "Laticínios e Ovos",   unidade: "12 un",  preco: 12.90, emoji: "🥚", descricao: "Dúzia, tipo grande." },
  { id: 18, nome: "Margarina cremosa",          categoria: "Laticínios e Ovos",   unidade: "500 g",  preco: 8.99,  emoji: "🧈", descricao: "Com sal, 65% de lipídios." },

  // Bebidas
  { id: 19, nome: "Água mineral sem gás",       categoria: "Bebidas",             unidade: "1,5 L",  preco: 2.49,  emoji: "💧", descricao: "Garrafa PET." },
  { id: 20, nome: "Suco de caju integral",      categoria: "Bebidas",             unidade: "1 L",    preco: 7.49,  emoji: "🧃", descricao: "Sem adição de açúcar." },
  { id: 21, nome: "Refrigerante de guaraná",    categoria: "Bebidas",             unidade: "2 L",    preco: 8.99,  emoji: "🥤", descricao: "Garrafa PET, gelar antes de servir." },
];

/* ---------- Funções de apoio ---------- */
const CHAVE_MERCADO  = "mercadoRapido.mercadoId";
const CHAVE_CARRINHO = "mercadoRapido.carrinho";

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function buscarBairro(id) {
  return BAIRROS.find((b) => b.id === id);
}

function buscarMercado(id) {
  return MERCADOS.find((m) => m.id === id);
}

function mercadosDoBairro(bairroId) {
  return MERCADOS.filter((m) => m.bairroId === bairroId);
}

/* Produtos com o preço ajustado ao mercado (arredondado de 5 em 5 centavos) */
function produtosDoMercado(mercadoId) {
  const mercado = buscarMercado(mercadoId);
  const fator = mercado ? mercado.fatorPreco : 1;
  return PRODUTOS_BASE.map((p) => ({
    ...p,
    preco: Math.round(p.preco * fator * 20) / 20,
  }));
}

/* Mercado escolhido na tela inicial */
function salvarMercadoSelecionado(id) {
  try { localStorage.setItem(CHAVE_MERCADO, id); } catch {}
}
function lerMercadoSelecionado() {
  try { return buscarMercado(localStorage.getItem(CHAVE_MERCADO)); }
  catch { return undefined; }
}

/* Carrinho: { mercadoId: "praia-azul", itens: { "1": 2, "5": 1 } } */
function lerCarrinho() {
  try {
    const c = JSON.parse(localStorage.getItem(CHAVE_CARRINHO));
    if (c && typeof c.itens === "object") return c;
  } catch {}
  return { mercadoId: null, itens: {} };
}
function salvarCarrinho(carrinho) {
  try { localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho)); } catch {}
}
function totalItensCarrinho(carrinho) {
  return Object.values(carrinho.itens).reduce((soma, qtd) => soma + qtd, 0);
}


/* ==========================================================
   APP — fluxo em uma página:
   1) escolher o bairro  2) escolher o mercado  3) ver o catálogo
   ========================================================== */
function iniciarApp() {
  const $ = (id) => document.getElementById(id);

  const el = {
    // geral / cabeçalho
    linkTrocar: $("link-trocar-mercado"),
    nomeMercado: $("nome-mercado-selecionado"),
    detalhes: $("detalhes-mercado"),
    linkCarrinho: $("link-carrinho"),
    contadorCarrinho: $("contador-carrinho"),
    toast: $("toast"),
    // etapa 1 e 2
    etapaBairro: $("etapa-bairro"),
    selectBairro: $("select-bairro"),
    secaoMercados: $("secao-mercados"),
    tituloMercados: $("titulo-mercados"),
    subtituloMercados: $("subtitulo-mercados"),
    listaMercados: $("lista-mercados"),
    // etapa 3
    etapaCatalogo: $("etapa-catalogo"),
    busca: $("input-busca-produto"),
    categorias: $("categorias-container"),
    contadorResultados: $("contador-resultados"),
    ordenacao: $("select-ordenacao"),
    lista: $("lista-produtos"),
    vazio: $("estado-vazio"),
    limpar: $("btn-limpar-filtros"),
    // etapa 4: carrinho
    etapaCarrinho: $("etapa-carrinho"),
    carrinhoVazio: $("carrinho-vazio"),
    carrinhoConteudo: $("carrinho-conteudo"),
    listaCarrinho: $("lista-carrinho"),
    resumoItens: $("resumo-itens"),
    resumoTotal: $("resumo-total"),
    btnFinalizar: $("btn-finalizar"),
    btnEsvaziar: $("btn-esvaziar"),
    btnContinuarVazio: $("btn-continuar-vazio"),
    pedidoConfirmado: $("pedido-confirmado"),
    pedidoConfirmadoTexto: $("pedido-confirmado-texto"),
    btnNovoPedido: $("btn-novo-pedido"),
  };

  const estado = { busca: "", categoria: "Todos", ordem: "relevancia" };
  let mercado = null;
  let bairro = null;
  let produtos = [];
  let etapaAtual = "bairro";

  /* ---------- Utilidades ---------- */
  const normalizar = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  let temporizadorToast;
  function mostrarToast(mensagem) {
    el.toast.textContent = mensagem;
    el.toast.classList.add("mostrar");
    clearTimeout(temporizadorToast);
    temporizadorToast = setTimeout(() => el.toast.classList.remove("mostrar"), 1800);
  }

  function atualizarContadorCarrinho() {
    el.contadorCarrinho.textContent = totalItensCarrinho(lerCarrinho());
  }

  /* ---------- Etapas ---------- */
  function mostrarEtapa(etapa) {
    etapaAtual = etapa;
    el.etapaBairro.hidden = etapa !== "bairro";
    el.etapaCatalogo.hidden = etapa !== "catalogo";
    el.etapaCarrinho.hidden = etapa !== "carrinho";
    el.linkTrocar.style.visibility = etapa === "bairro" ? "hidden" : "visible";

    if (etapa === "catalogo") {
      el.linkTrocar.textContent = "← Trocar mercado";
      el.nomeMercado.textContent = mercado.nome;
      el.detalhes.textContent =
        `${bairro.nome} · ${mercado.endereco} · Pronto em ~${mercado.tempoRetirada} min`;
    } else if (etapa === "carrinho") {
      el.linkTrocar.textContent = "← Continuar comprando";
      el.nomeMercado.textContent = "Seu carrinho";
      el.detalhes.textContent = "";
      renderizarCarrinho();
    } else {
      el.nomeMercado.textContent = "Mercado Rápido";
      el.detalhes.textContent = "";
    }
    window.scrollTo({ top: 0 });
  }

  /* ---------- Etapa 1: bairros ---------- */
  el.selectBairro.innerHTML =
    '<option value="" selected disabled>Selecione seu bairro</option>' +
    BAIRROS.map((b) => `<option value="${b.id}">${b.nome}</option>`).join("");

  /* ---------- Etapa 2: mercados do bairro ---------- */
  function renderizarMercados(bairroId) {
    const b = buscarBairro(bairroId);
    const mercados = mercadosDoBairro(bairroId);

    el.tituloMercados.textContent = `Mercados próximos em ${b.nome}`;
    el.subtituloMercados.textContent =
      `${mercados.length} ${mercados.length === 1 ? "unidade encontrada" : "unidades encontradas"}`;

    el.listaMercados.innerHTML = mercados
      .map((m) => `
        <article class="card-mercado">
          <div class="card-mercado__topo">
            <div class="card-mercado__icone" aria-hidden="true">🏪</div>
            <div class="card-mercado__info">
              <h3 class="card-mercado__nome">${m.nome}</h3>
              <p class="card-mercado__endereco">${m.endereco} · ${b.nome}</p>
              <p class="card-mercado__tempo">Pronto em aproximadamente ${m.tempoRetirada} min</p>
            </div>
            <span class="card-mercado__distancia">${m.distancia}</span>
          </div>
          <button type="button" class="btn-primario btn-selecionar" data-mercado="${m.id}">
            Selecionar mercado ›
          </button>
        </article>`)
      .join("");

    el.secaoMercados.hidden = false;
    el.secaoMercados.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  el.selectBairro.addEventListener("change", (e) => renderizarMercados(e.target.value));

  el.listaMercados.addEventListener("click", (e) => {
    const botao = e.target.closest("[data-mercado]");
    if (botao) selecionarMercado(botao.dataset.mercado);
  });

  function selecionarMercado(mercadoId) {
    // Trocou de mercado: o carrinho antigo não vale mais (preços diferentes)
    const carrinho = lerCarrinho();
    if (carrinho.mercadoId && carrinho.mercadoId !== mercadoId) {
      salvarCarrinho({ mercadoId: null, itens: {} });
    }
    salvarMercadoSelecionado(mercadoId);

    mercado = buscarMercado(mercadoId);
    bairro = buscarBairro(mercado.bairroId);
    produtos = produtosDoMercado(mercado.id);

    el.selectBairro.value = bairro.id;
    renderizarMercados(bairro.id);

    estado.busca = "";
    estado.categoria = "Todos";
    estado.ordem = "relevancia";
    el.busca.value = "";
    el.ordenacao.value = "relevancia";

    atualizarContadorCarrinho();
    renderizarCategorias();
    renderizarProdutos();
    mostrarEtapa("catalogo");
  }

  el.linkTrocar.addEventListener("click", (e) => {
    e.preventDefault();
    if (etapaAtual === "carrinho") irParaCompras();
    else mostrarEtapa("bairro");
  });

  /* ---------- Etapa 3: catálogo ---------- */
  function renderizarCategorias() {
    const nomes = ["Todos", ...new Set(produtos.map((p) => p.categoria))];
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
    const termo = normalizar(estado.busca.trim());

    const lista = produtos.filter((p) => {
      const categoriaOk = estado.categoria === "Todos" || p.categoria === estado.categoria;
      const buscaOk = !termo || normalizar(`${p.nome} ${p.descricao} ${p.categoria}`).includes(termo);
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
            <span aria-hidden="true">${p.emoji}</span>
          </div>
          <div class="card-produto__corpo">
            <h3 class="card-produto__nome">${p.nome}</h3>
            <p class="card-produto__descricao">${p.descricao}</p>
            <p class="card-produto__unidade">${p.unidade}</p>
            <div class="card-produto__rodape">
              <span class="card-produto__preco">${formatarPreco(p.preco)}</span>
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

  function adicionarAoCarrinho(produtoId) {
    let carrinho = lerCarrinho();
    if (carrinho.mercadoId !== mercado.id) {
      carrinho = { mercadoId: mercado.id, itens: {} };
    }
    carrinho.itens[produtoId] = (carrinho.itens[produtoId] || 0) + 1;
    salvarCarrinho(carrinho);
    atualizarContadorCarrinho();

    el.linkCarrinho.classList.remove("pulsar");
    void el.linkCarrinho.offsetWidth; // reinicia a animação
    el.linkCarrinho.classList.add("pulsar");

    const produto = produtos.find((p) => p.id === produtoId);
    mostrarToast(`${produto.nome} adicionado ao carrinho`);
  }

  /* ---------- Eventos do catálogo ---------- */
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

    adicionarAoCarrinho(Number(botao.dataset.id));

    botao.classList.add("adicionado");
    botao.textContent = "Adicionado ✓";
    setTimeout(() => {
      botao.classList.remove("adicionado");
      botao.textContent = "Adicionar";
    }, 1000);
  });

  /* ---------- Etapa 4: carrinho ---------- */
  function irParaCompras() {
    mostrarEtapa(mercado ? "catalogo" : "bairro");
  }

  function renderizarCarrinho() {
    const carrinho = lerCarrinho();
    const mercadoCarrinho = buscarMercado(carrinho.mercadoId);
    const produtosCarrinho = mercadoCarrinho ? produtosDoMercado(mercadoCarrinho.id) : [];

    const itens = Object.entries(carrinho.itens)
      .map(([id, qtd]) => ({ produto: produtosCarrinho.find((p) => p.id === Number(id)), qtd }))
      .filter((i) => i.produto && i.qtd > 0);

    const vazio = itens.length === 0;
    el.pedidoConfirmado.hidden = true;
    el.carrinhoVazio.hidden = !vazio;
    el.carrinhoConteudo.hidden = vazio;
    if (vazio) return;

    const bairroCarrinho = buscarBairro(mercadoCarrinho.bairroId);
    el.detalhes.textContent =
      `${mercadoCarrinho.nome} · ${bairroCarrinho.nome} · Pronto em ~${mercadoCarrinho.tempoRetirada} min`;

    el.listaCarrinho.innerHTML = itens
      .map(({ produto: p, qtd }) => `
        <article class="item-carrinho">
          <div class="item-carrinho__icone" aria-hidden="true">${p.emoji}</div>
          <div class="item-carrinho__info">
            <h3 class="item-carrinho__nome">${p.nome}</h3>
            <p class="item-carrinho__detalhe">${p.unidade} · ${formatarPreco(p.preco)} cada</p>
            <div class="qtd">
              <button type="button" data-acao="diminuir" data-id="${p.id}" aria-label="Diminuir quantidade">−</button>
              <span>${qtd}</span>
              <button type="button" data-acao="aumentar" data-id="${p.id}" aria-label="Aumentar quantidade">+</button>
            </div>
          </div>
          <div class="item-carrinho__lado">
            <strong class="item-carrinho__subtotal">${formatarPreco(p.preco * qtd)}</strong>
            <button type="button" class="item-carrinho__remover" data-acao="remover" data-id="${p.id}">Remover</button>
          </div>
        </article>`)
      .join("");

    const totalQtd = itens.reduce((soma, i) => soma + i.qtd, 0);
    const totalPreco = itens.reduce((soma, i) => soma + i.qtd * i.produto.preco, 0);
    el.resumoItens.textContent = `${totalQtd} ${totalQtd === 1 ? "item" : "itens"}`;
    el.resumoTotal.textContent = formatarPreco(Math.round(totalPreco * 100) / 100);
  }

  function alterarQuantidade(id, delta) {
    const carrinho = lerCarrinho();
    const nova = (carrinho.itens[id] || 0) + delta;
    if (nova <= 0) delete carrinho.itens[id];
    else carrinho.itens[id] = nova;
    salvarCarrinho(carrinho);
    atualizarContadorCarrinho();
    renderizarCarrinho();
  }

  el.linkCarrinho.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarEtapa("carrinho");
  });

  el.listaCarrinho.addEventListener("click", (e) => {
    const botao = e.target.closest("[data-acao]");
    if (!botao) return;
    const id = botao.dataset.id;
    if (botao.dataset.acao === "aumentar") alterarQuantidade(id, 1);
    if (botao.dataset.acao === "diminuir") alterarQuantidade(id, -1);
    if (botao.dataset.acao === "remover") alterarQuantidade(id, -Infinity);
  });

  el.btnEsvaziar.addEventListener("click", () => {
    salvarCarrinho({ mercadoId: null, itens: {} });
    atualizarContadorCarrinho();
    renderizarCarrinho();
    mostrarToast("Carrinho esvaziado");
  });

  el.btnFinalizar.addEventListener("click", () => {
    const mercadoPedido = buscarMercado(lerCarrinho().mercadoId);
    const codigo = "MR" + Math.floor(1000 + Math.random() * 9000);

    el.pedidoConfirmadoTexto.textContent =
      `Pedido ${codigo} confirmado. Retire em ${mercadoPedido.nome} em aproximadamente ${mercadoPedido.tempoRetirada} minutos.`;

    salvarCarrinho({ mercadoId: null, itens: {} });
    atualizarContadorCarrinho();
    el.carrinhoConteudo.hidden = true;
    el.carrinhoVazio.hidden = true;
    el.pedidoConfirmado.hidden = false;
    el.detalhes.textContent = "";
    window.scrollTo({ top: 0 });
  });

  el.btnContinuarVazio.addEventListener("click", irParaCompras);
  el.btnNovoPedido.addEventListener("click", () => mostrarEtapa("bairro"));

  /* ---------- Início ----------
     Vindo do carrinho (catalogo.html#continuar) volta direto ao catálogo;
     caso contrário começa na escolha do bairro. */
  atualizarContadorCarrinho();
  const mercadoSalvo = lerMercadoSelecionado();
  if (window.location.hash === "#continuar" && mercadoSalvo) {
    selecionarMercado(mercadoSalvo.id);
    history.replaceState(null, "", window.location.pathname);
  } else {
    mostrarEtapa("bairro");
  }
}


iniciarApp();
