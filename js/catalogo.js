/*
 * RESPONSABILIDADE: Catálogo de produtos e troca de mercado
 * Depende de: js/dados.js
 */

function iniciarApp() {
    const $ = (id) => document.getElementById(id);

    const el = {
        linkTrocar: $("link-trocar-mercado"),
        nomeMercado: $("nome-mercado-selecionado"),
        detalhes: $("detalhes-mercado"),
        linkCarrinho: $("link-carrinho"),
        toast: $("toast"),
        etapaBairro: $("etapa-bairro"),
        selectBairro: $("select-bairro"),
        secaoMercados: $("secao-mercados"),
        tituloMercados: $("titulo-mercados"),
        subtituloMercados: $("subtitulo-mercados"),
        listaMercados: $("lista-mercados"),
        etapaCatalogo: $("etapa-catalogo"),
        busca: $("input-busca-produto"),
        categorias: $("categorias-container"),
        contadorResultados: $("contador-resultados"),
        ordenacao: $("select-ordenacao"),
        lista: $("lista-produtos"),
        vazio: $("estado-vazio"),
        limpar: $("btn-limpar-filtros"),
    };

    const estado = { busca: "", categoria: "Todos", ordem: "relevancia", etapa: "bairro" };
    let mercadoAtual = null;
    let bairroAtual = null;
    let produtosAtuais = [];
    let temporizadorToast;

    function mostrarToast(mensagem) {
        el.toast.textContent = mensagem;
        el.toast.classList.add("mostrar");
        clearTimeout(temporizadorToast);
        temporizadorToast = setTimeout(() => el.toast.classList.remove("mostrar"), 2000);
    }

    function mostrarEtapa(etapa) {
        estado.etapa = etapa;
        const noCatalogo = etapa === "catalogo";
        el.etapaBairro.hidden = noCatalogo;
        el.etapaCatalogo.hidden = !noCatalogo;

        if (noCatalogo && mercadoAtual) {
            el.linkTrocar.textContent = "← Trocar mercado";
            el.linkTrocar.href = "#";
            el.nomeMercado.textContent = mercadoAtual.nome;
            el.detalhes.textContent =
                `${bairroAtual.nome} · ${mercadoAtual.endereco} · Pronto em ~${mercadoAtual.tempoRetirada} min`;
        } else {
            el.linkTrocar.textContent = "← Início";
            el.linkTrocar.href = "../index.html";
            el.nomeMercado.textContent = "Mercado Rápido";
            el.detalhes.textContent = "";
        }
        window.scrollTo({ top: 0});
    }

    
}