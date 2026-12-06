/*
 * RESPONSABILIDADE: Tela inicial (escolha do mercado)
 */

const CHAVE_CARRINHO = 'carrinho';
const CHAVE_MERCADO = 'mercadoSelecionado';

const listaMercadoEl = document.getElementById('lista-mercados');
const inputBuscaEl = document.getElementById('input-busca-mercado');
const contadorCarrinhoEl = document.getElementById('contador-carrinho');

// Remove acentos e deixa minúsculo para facilitar a busca
function normalizarTexto(texto) {
    return String(texto || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

// Lê a lista de mercados vinda do arquivo dados.js
function obterMercados() {
    if (typeof mercados !== 'undefined' && Array.isArray(mercados)) {
        return mercados;
    }

    console.warn('A lista "mercados" não foi encontrada em js/dados.js');
    return [];
}

// Atualiza o contador do carrinho no cabeçalho
function atualizarContadorCarrinho() {
    try {
        const dados = localStorage.getItem(CHAVE_CARRINHO);
        const carrinho = dados ? JSON.parse(dados) : [];

        const totalItens = carrinho.reduce((soma, item) => {
            return soma + (Number(item.quantidade) || 1);
        }, 0);

        if (contadorCarrinhoEl) {
            contadorCarrinhoEl.textContent = totalItens;
        }
    } catch (erro) {
        console.error('Erro ao ler o carrinho d localStorage', erro);
        if (contadorCarrinhoEl) {
            contadorCarrinhoEl.textContent = '0';
        }
    }
}

// Salva o mercado escolhido e vai para o catálogo
function selecionarMercado(mercado) {
    localStorage.setItem(CHAVE_MERCADO, JSON.stringify(mercado));
    window.location.href = 'pages/catalogo.html';
}

// Renderiza os cards dos mercados na tela
function renderizarMercados(lista) {
    listaMercadoEl.innerHTML = '';

    if (lista.length === 0) {
        listaMercadoEl.innerHTML = `
      <div class="mercados-vazio">
        <p>Nenhum mercado encontrado para a sua busca.</p>
      </div>
    `;
        return;
    }
    lista.forEach((mercado) => {
        const card = document.createElement('article');
        card.className = 'card-mercado';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('arial-label', `Escolher ${mercado.nome || 'mercado'}`);

        const inicial = (mercado.nome || 'M').charAt(0).toUpperCase();
        const imagemHtml = mercado.imagem
            ? `<img src="${mercado.imagem}" alt="${mercado.nome}" class="mercado-img">`
            : `<div class="mercado-placeholder" aria-hidden="true">${inicial}</div>`;

        const localTexto = mercado.bairro || mercado.endereco || 'Bairro não informado';
        const tempoTexto = mercado.tempoEntrega || mercado.tempoRetirada || 'Retirada Rápida';

        card.innerHTML = `
      ${imagemHtml}
      <div class="mercado-conteudo">
        <h3>${mercado.nome || 'Mercado'}</h3>
        <p class="mercado-bairro">${localTexto}</p>
        ${mercado.endereco && mercado.bairro ? `<p class="mercado-info">${mercado.endereco}</p>` : ''}
        <div class="mercado-rodape">
          <span class="mercado-tempo">${tempoTexto}</span>
          <span class="mercado-cta">Ver produtos →</span>
        </div>
      </div>
    `;

        card.addEventListener('click', () => selecionarMercado(mercado));
        card.addEventListener('keydown', (evento) => {
            if (evento.key === 'Enter' || evento.key === '') {
                evento.preventDefault();
                selecionarMercado(mercado);
            }
        });

        listaMercadoEl.appendChild(card);
    });
}

// Filtra mercados em tempo real por nome, bairro ou endereço
function filtrarMercados() {
    const busca = normalizarTexto(termo);
    const todosMercados = obterMercados();

    if (!busca) {
        renderizarMercados(todosMercados);
        return;
    }

    const filtrados = todosMercados.filter((mercado) => {
        const nome = normalizarTexto(mercado.nome);
        const bairro = normalizarTexto(mercado.bairro);
        const endereco = normalizarTexto(mercado.endereco);

        return nome.includes(busca) || bairro.includes(busca) || endereco.includes(busca);
    });

    renderizarMercados(filtrados);
}

// Inicialização da página
document.addEventListener('DOMContentLoaded', () => {
    atualizarContadorCarrinho();
    renderizarMercados(obterMercados());

    if(inputBuscaEl){
        inputBuscaEl.addEventListener('input', (evento) => {
            filtrarMercados(evento.target.value);
        });
    }
});