import "./commands";

import "cypress-plugin-api";

import "cypress-mochawesome-reporter/register";

before(() => {
  cy.limparCarrinhos();
  cy.limparProdutos();
  cy.limparUsuarios();
});
