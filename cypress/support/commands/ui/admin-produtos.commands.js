const seletores = {
  menuCadastrarProdutos: '[data-testid="cadastrar-produtos"]',
  nome: '[data-testid="nome"]',
  preco: '[data-testid="preco"]',
  descricao: '[data-testid="descricao"]',
  quantidade: '[data-testid="quantity"]',
  cadastrar: '[data-testid="cadastarProdutos"]',
};

Cypress.Commands.add("ui_AbrirCadastroProdutos", () => {
  cy.get(seletores.menuCadastrarProdutos).click();
});

Cypress.Commands.add("ui_PreencherCadastroProduto", (produto) => {
  cy.get(seletores.nome).clear();
  cy.get(seletores.nome).type(produto.nome);
  cy.get(seletores.preco).clear();
  cy.get(seletores.preco).type(produto.preco);
  cy.get(seletores.descricao).clear();
  cy.get(seletores.descricao).type(produto.descricao);
  cy.get(seletores.quantidade).clear();
  cy.get(seletores.quantidade).type(produto.quantidade);
});

Cypress.Commands.add("ui_EnviarCadastroProduto", () => {
  cy.get(seletores.cadastrar).click();
});
