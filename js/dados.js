/*
 * RESPONSABILIDADE: Base única de dados, localStorage e utilitários
 *
 * Chaves do localStorage (padrão do squad):
 *   "mercadoSelecionado" -> objeto completo do mercado escolhido
 *   "carrinho"           -> array de { id, mercadoId, nome, categoria, unidade, preco, emoji, imagem, quantidade }
 */

const CHAVE_MERCADO = "mercadoSelecionado";
const CHAVE_CARRINHO = "carrinho";

// BAIRROS
const bairros = [
    { id: 'centro', nome: 'Centro' },
    { id: 'atalaia', nome: 'Atalaia' },
    { id: 'sao-jose', nome: 'São José' },
    { id: 'coroa-do-meio', nome: 'Coroa do Meio' },
    { id: 'marivan', nome: 'Marivan' },
    { id: 'jardins', nome: 'Jardins' },
    { id: '18-do-forte', nome: '18 do Forte' },
];
// MERCADOS PARCEIROS
const mercados = [
    { id: "mercado-central", bairroId: "centro", bairro: "Centro", nome: "Mercado Central", endereco: "Rua das Flores, 120", distancia: "800 m", tempoRetirada: 10, fatorPreco: 1.00, imagem: "" },
    { id: "super-bom-preco", bairroId: "atalaia", bairro: "Atalaia", nome: "Super Bom Preço", endereco: "Av. Beira Mar, 450", distancia: "1,5 km", tempoRetirada: 15, fatorPreco: 0.99, imagem: "" },
    { id: "atacadao-bairro", bairroId: "sao-jose", bairro: "São José", nome: "Atacadão do Bairro", endereco: "Rua São João, 78", distancia: "2,3 km", tempoRetirada: 20, fatorPreco: 0.94, imagem: "" },
    { id: "praia-azul", bairroId: "coroa-do-meio", bairro: "Coroa do Meio", nome: "Mercadinho Praia Azul", endereco: "Av. Santos Dumont, 1020", distancia: "600 m", tempoRetirada: 10, fatorPreco: 1.03, imagem: "" },
    { id: "super-coroa", bairroId: "coroa-do-meio", bairro: "Coroa do Meio", nome: "Super Coroa", endereco: "Rua Dep. Silvio Teixeira, 85", distancia: "1,1 km", tempoRetirada: 15, fatorPreco: 0.98, imagem: "" },
    { id: "marivan-popular", bairroId: "marivan", bairro: "Marivan", nome: "Mercado Marivan Popular", endereco: "Rua Min. Geraldo Barreto, 240", distancia: "800 m", tempoRetirada: 15, fatorPreco: 0.97, imagem: "" },
    { id: "atacado-marivan", bairroId: "marivan", bairro: "Marivan", nome: "Atacado Marivan", endereco: "Av. Tancredo Neves, 1500", distancia: "1,6 km", tempoRetirada: 20, fatorPreco: 0.95, imagem: "" },
    { id: "emporio-jardins", bairroId: "jardins", bairro: "Jardins", nome: "Empório Jardins", endereco: "Rua Pedro Calazans, 310", distancia: "700 m", tempoRetirada: 10, fatorPreco: 1.08, imagem: "" },
    { id: "jardins-express", bairroId: "jardins", bairro: "Jardins", nome: "Mercado Jardins Express", endereco: "Av. Ivo do Prado, 575", distancia: "1,3 km", tempoRetirada: 15, fatorPreco: 1.02, imagem: "" },
    { id: "mercado-18", bairroId: "18-do-forte", bairro: "18 do Forte", nome: "Mercado 18 do Forte", endereco: "Rua Bahia, 128", distancia: "500 m", tempoRetirada: 10, fatorPreco: 1.00, imagem: "" },
    { id: "super-forte", bairroId: "18-do-forte", bairro: "18 do Forte", nome: "Super Forte Mais", endereco: "Av. Rio Branco, 402", distancia: "1,4 km", tempoRetirada: 20, fatorPreco: 0.96, imagem: "" },
];
// PRODUTOS BASE (preço ajustado pelo fatorPreco de cada mercado)
const produtos = [
    // Grãos e Cereais
    { id: 1, nome: "Arroz branco tipo 1", categoria: "Grãos e Cereais", unidade: "5 kg", preco: 26.90, emoji: "🍚", imagem: "", descricao: "Grãos soltos, ideal para o dia a dia." },
    { id: 2, nome: "Feijão carioca", categoria: "Grãos e Cereais", unidade: "1 kg", preco: 9.49, emoji: "🫘", imagem: "", descricao: "Tipo 1, cozimento rápido." },
    { id: 3, nome: "Feijão preto", categoria: "Grãos e Cereais", unidade: "1 kg", preco: 9.99, emoji: "🫘", imagem: "", descricao: "Perfeito para feijoada." },
    { id: 4, nome: "Flocão de milho", categoria: "Grãos e Cereais", unidade: "500 g", preco: 2.49, emoji: "🌽", imagem: "", descricao: "Para o cuscuz nordestino." },

    // Massas e Farinhas
    { id: 5, nome: "Macarrão espaguete", categoria: "Massas e Farinhas", unidade: "500 g", preco: 4.29, emoji: "🍝", imagem: "", descricao: "Massa de sêmola com ovos." },
    { id: 6, nome: "Farinha de mandioca", categoria: "Massas e Farinhas", unidade: "1 kg", preco: 7.99, emoji: "🌾", imagem: "", descricao: "Crua, tipo 1." },
    { id: 7, nome: "Farinha de trigo", categoria: "Massas e Farinhas", unidade: "1 kg", preco: 5.49, emoji: "🌾", imagem: "", descricao: "Tradicional, para bolos e pães." },

    // Óleos e Temperos
    { id: 8, nome: "Óleo de soja", categoria: "Óleos e Temperos", unidade: "900 ml", preco: 7.49, emoji: "🌻", imagem: "", descricao: "Refinado, garrafa PET." },
    { id: 9, nome: "Azeite extravirgem", categoria: "Óleos e Temperos", unidade: "500 ml", preco: 39.90, emoji: "🫒", imagem: "", descricao: "Acidez máxima de 0,5%." },
    { id: 10, nome: "Sal refinado", categoria: "Óleos e Temperos", unidade: "1 kg", preco: 2.99, emoji: "🧂", imagem: "", descricao: "Iodado, para todo uso." },
    { id: 11, nome: "Extrato de tomate", categoria: "Óleos e Temperos", unidade: "340 g", preco: 3.99, emoji: "🍅", imagem: "", descricao: "Concentrado, para molhos." },

    // Mercearia
    { id: 12, nome: "Açúcar cristal", categoria: "Mercearia", unidade: "1 kg", preco: 4.49, emoji: "🍬", imagem: "", descricao: "Cristal, pacote econômico." },
    { id: 13, nome: "Café torrado e moído", categoria: "Mercearia", unidade: "250 g", preco: 17.90, emoji: "☕", imagem: "", descricao: "Sabor tradicional, torra média." },
    { id: 14, nome: "Biscoito cream cracker", categoria: "Mercearia", unidade: "400 g", preco: 4.49, emoji: "🍪", imagem: "", descricao: "Crocante, pacote com 3 embalagens." },
    { id: 15, nome: "Sardinha em óleo", categoria: "Mercearia", unidade: "125 g", preco: 6.49, emoji: "🐟", imagem: "", descricao: "Lata com abertura fácil." },

    // Laticínios e Ovos
    { id: 16, nome: "Leite integral", categoria: "Laticínios e Ovos", unidade: "1 L", preco: 5.49, emoji: "🥛", imagem: "", descricao: "Longa vida, caixa." },
    { id: 17, nome: "Ovos brancos", categoria: "Laticínios e Ovos", unidade: "12 un", preco: 12.90, emoji: "🥚", imagem: "", descricao: "Dúzia, tipo grande." },
    { id: 18, nome: "Margarina cremosa", categoria: "Laticínios e Ovos", unidade: "500 g", preco: 8.99, emoji: "🧈", imagem: "", descricao: "Com sal, 65% de lipídios." },

    // Bebidas
    { id: 19, nome: "Água mineral sem gás", categoria: "Bebidas", unidade: "1,5 L", preco: 2.49, emoji: "💧", imagem: "", descricao: "Garrafa PET." },
    { id: 20, nome: "Suco de caju integral", categoria: "Bebidas", unidade: "1 L", preco: 7.49, emoji: "🧃", imagem: "", descricao: "Sem adição de açúcar." },
    { id: 21, nome: "Refrigerante de guaraná", categoria: "Bebidas", unidade: "2 L", preco: 8.99, emoji: "🥤", imagem: "", descricao: "Garrafa PET, gelar antes de servir." },
];


// UTILITÁRIOS
function normalizarTexto(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase()
        .trim();
}

function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

function buscarBairro(id) {
    return bairros.find((b) => b.id === id) || null;
}

function buscarMercado(id) {
    return mercados.find((m) => m.id === id) || null;
}

function mercadosDoBairro(bairroId) {
    return mercados.filter((m) => m.bairroId === bairroId);
}

function produtosDoMercado(mercadoId) {
    const mercado = buscarMercado(mercadoId);
    const fator = mercado ? mercado.fatorPreco : 1;
    return produtos.map((p) => ({
        ...p,
        mercadoId,
        preco: Math.round(p.preco * fator * 20) / 20,
    }));
}

// MERCADO SELECIONADO
function salvarMercadoSelecionado(mercadoOuId) {
    const mercado = typeof mercadoOuId === "string" ? buscarMercado(mercadoOuId) : mercadoOuId;
    if (!mercado) return;
    try {
        localStorage.setItem(CHAVE_MERCADO, JSON.stringify(mercado));
    } catch (erro) {
        console.error("Erro ao salvar mercado selecionado:", erro);
    }
}

function lerMercadoSelecionado() {
    try {
        const salvo = JSON.parse(localStorage.getItem(CHAVE_MERCADO));
        if (!salvo || !salvo.id) return null;
        return buscarMercado(salvo.id) || null;
    } catch {
        return null;
    }
}
// CARRINHO
function lerCarrinho() {
    try {
        const dados = JSON.parse(localStorage.getItem(CHAVE_CARRINHO));
        return Array.isArray(dados) ? dados : [];
    } catch (erro) {
        return [];
    }
}

function salvarCarrinho(carrinho){
    try{
        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
    }catch (erro){
        console.error("Erro ao salvar o carrinho.");
    }
    atualizarContadorCarrinho();
}

function adicionarAoCarrinho(produto) {
    let carrinho = lerCarrinho();

    // Garante que o carrinho não mistura itens de mercados diferentes
    if (carrinho.length > 0 && carrinho[0].mercadoId !== produto.mercadoId) {
        carrinho = [];
    }

    const item = carrinho.find((i) => i.id === produto.id && i.mercadoId === produto.mercadoId);
    if (item) {
        item.quantidade = (Number(item.quantidade) || 1) + 1;
    } else {
        carrinho.push({ ...produto, quantidade: 1 });
    }
    salvarCarrinho(carrinho);
}

function limparCarrinho() {
    localStorage.removeItem(CHAVE_CARRINHO);
    atualizarContadorCarrinho();
}

function calcularTotalCarrinho() {
    return lerCarrinho().reduce((soma, item) => {
        return soma + (Number(item.preco) || 0) * (Number(item.quantidade) || 1);
    }, 0);
}

function atualizarContadorCarrinho() {
    const el = document.getElementById("contador-carrinho");
    if (!el) return;
    const total = lerCarrinho().reduce((soma, item) => soma + (Number(item.quantidade) || 1), 0);
    el.textContent = total;
}

document.addEventListener("DOMContentLoaded", atualizarContadorCarrinho);