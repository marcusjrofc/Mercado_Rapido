/*
 * RESPONSABILIDADE: Base de dados simulada e persistência (localStorage)
 *
 * Chaves do localStorage:
 *   "mercadoSelecionado" -> objeto do mercado escolhido
 *   "carrinho"           -> array de { id, mercadoId, nome, categoria, preco, imagem, quantidade }
 */

// MERCADOS PARCEIROS
// imagem vazia = a home mostra a inicial do mercado (shortcut: trocar por "assets/img/..." quando houver fotos)
const mercados = [
  { id: 1, nome: "Mercado Central",    bairro: "Centro",     endereco: "Rua das Flores, 120", distancia: 0.8, imagem: "" },
  { id: 2, nome: "Super Bom Preço",    bairro: "Atalaia",    endereco: "Av. Beira Mar, 450",  distancia: 1.5, imagem: "" },
  { id: 3, nome: "Atacadão do Bairro", bairro: "São José",   endereco: "Rua São João, 78",    distancia: 2.3, imagem: "" },
];

// PRODUTOS
const produtos = [
  { id: 1,  mercadoId: 1, nome: "Arroz 5kg",             categoria: "Mercearia",  preco: 27.90, imagem: "" },
  { id: 2,  mercadoId: 1, nome: "Feijão Carioca 1kg",    categoria: "Mercearia",  preco: 8.49,  imagem: "" },
  { id: 3,  mercadoId: 1, nome: "Leite Integral 1L",     categoria: "Laticínios", preco: 5.29,  imagem: "" },
  { id: 4,  mercadoId: 1, nome: "Banana Prata (kg)",     categoria: "Hortifruti", preco: 6.99,  imagem: "" },
  { id: 5,  mercadoId: 1, nome: "Refrigerante 2L",       categoria: "Bebidas",    preco: 9.90,  imagem: "" },

  { id: 6,  mercadoId: 2, nome: "Café 500g",             categoria: "Mercearia",  preco: 18.90, imagem: "" },
  { id: 7,  mercadoId: 2, nome: "Queijo Mussarela (kg)", categoria: "Laticínios", preco: 49.90, imagem: "" },
  { id: 8,  mercadoId: 2, nome: "Tomate (kg)",           categoria: "Hortifruti", preco: 7.49,  imagem: "" },
  { id: 9,  mercadoId: 2, nome: "Suco de Laranja 1L",    categoria: "Bebidas",    preco: 8.99,  imagem: "" },

  { id: 10, mercadoId: 3, nome: "Macarrão 500g",         categoria: "Mercearia",  preco: 4.79,  imagem: "" },
  { id: 11, mercadoId: 3, nome: "Iogurte Natural",       categoria: "Laticínios", preco: 3.99,  imagem: "" },
  { id: 12, mercadoId: 3, nome: "Água Mineral 1,5L",     categoria: "Bebidas",    preco: 2.99,  imagem: "" },
];

// MERCADO SELECIONADO
function salvarMercadoSelecionado(mercado) {
  localStorage.setItem("mercadoSelecionado", JSON.stringify(mercado));
}

function lerMercadoSelecionado() {
  try {
    return JSON.parse(localStorage.getItem("mercadoSelecionado"));
  } catch {
    return null;
  }
}

// CARRINHO (itens "achatados": o produto + quantidade, formato que o carrinho.js lê)
function lerCarrinho() {
  try {
    return JSON.parse(localStorage.getItem("carrinho")) || [];
  } catch {
    return [];
  }
}

function salvarCarrinho(carrinho) {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  atualizarContadorCarrinho();
}

function adicionarAoCarrinho(produto) {
  const carrinho = lerCarrinho();
  const item = carrinho.find(i => i.id === produto.id);

  if (item) item.quantidade++;
  else carrinho.push({ ...produto, quantidade: 1 });

  salvarCarrinho(carrinho);
}

function limparCarrinho() {
  localStorage.removeItem("carrinho");
  atualizarContadorCarrinho();
}

// CONTADOR DO CARRINHO NO HEADER (<span id="contador-carrinho">)
function atualizarContadorCarrinho() {
  const el = document.getElementById("contador-carrinho");
  if (el) el.textContent = lerCarrinho().reduce((soma, i) => soma + i.quantidade, 0);
}

document.addEventListener("DOMContentLoaded", atualizarContadorCarrinho);