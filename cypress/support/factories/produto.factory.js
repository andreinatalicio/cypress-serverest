import baseProduto from "../../fixtures/produto.json";

export const gerarProduto = (overrides = {}) => {
  const uniqueSuffix = `${Date.now()}${Cypress._.random(0, 9999)}`;
  return {
    ...baseProduto,
    nome: `cypress-serverest-challenge Produto Teste ${uniqueSuffix}`,
    ...overrides,
  };
};
