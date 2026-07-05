export const gerarCarrinho = (idProduto, quantidade = 1) => ({
  produtos: [{ idProduto, quantidade }],
});
