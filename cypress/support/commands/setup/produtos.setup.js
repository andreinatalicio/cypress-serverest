import { gerarProduto } from "../../factories/produto.factory";

Cypress.Commands.add("criarProduto", (overrides = {}) => {
  const produto = gerarProduto(overrides);
  return cy.autenticarViaApi().then(({ token }) => {
    return cy.api_CriarProduto(produto, token).then((response) => {
      expect(response.status, "pré-condição: criação de produto").to.eq(201);
      return { produto, id: response.body._id, token };
    });
  });
});

Cypress.Commands.add("limparProdutos", () => {
  cy.api_ListarProdutos().then((response) => {
    const produtos = response.body.produtos.filter((produto) =>
      produto.nome.startsWith("cypress-serverest-challenge")
    );

    if (produtos.length === 0) return;

    cy.autenticarViaApi().then(({ token }) => {
      produtos.forEach((produto) => cy.api_ExcluirProduto(produto._id, token));
    });
  });
});
