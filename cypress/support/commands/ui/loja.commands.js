const seletores = {
  pesquisar: '[data-testid="pesquisar"]',
  botaoPesquisar: '[data-testid="botaoPesquisar"]',
  adicionarNaLista: '[data-testid="adicionarNaLista"]',
  produtoNaLista: '[data-testid="shopping-cart-product-name"]',
};

Cypress.Commands.add("ui_PesquisarProduto", (termo) => {
  cy.get(seletores.pesquisar).clear();
  cy.get(seletores.pesquisar).type(termo);
  cy.get(seletores.botaoPesquisar).click();
});

Cypress.Commands.add("ui_AdicionarNaLista", () => {
  cy.get(seletores.adicionarNaLista).click();
});

Cypress.Commands.add("ui_ItemDaLista", (nome) => {
  return cy.contains(seletores.produtoNaLista, nome);
});
