/*
 * RESPONSABILIDADE: Tela de pagamento e retirada sem fila
 *
 * O que implementar aqui:
 * 1. Validar se há itens no carrinho e exibir o resumo/opções de pagamento em #forma-pagamento.
 * 2. Ao clicar em #btn-confirmar-pedido:
 *    - Gerar um código aleatório de retirada (ex: MR-4829) e colocar em #codigo-pedido.
 *    - Exibir o endereço do mercado selecionado em #endereco-retirada.
 *    - Esconder #forma-pagamento e remover o atributo "hidden" de #comprovante-retirada.
 *    - Limpar o carrinho no localStorage.
 */
