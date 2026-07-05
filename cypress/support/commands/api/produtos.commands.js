import { apiUrl } from "../../config";

Cypress.Commands.add("api_CriarProduto", (produto, token, options = {}) => {
  return cy.api({
    method: "POST",
    url: `${apiUrl()}/produtos`,
    body: produto,
    headers: { Authorization: token },
    failOnStatusCode: false,
    ...options,
  });
});

Cypress.Commands.add("api_ListarProdutos", (filters = {}, options = {}) => {
  return cy.api({
    method: "GET",
    url: `${apiUrl()}/produtos`,
    qs: filters,
    failOnStatusCode: false,
    ...options,
  });
});

Cypress.Commands.add("api_BuscarProdutoPorId", (produtoId, options = {}) => {
  return cy.api({
    method: "GET",
    url: `${apiUrl()}/produtos/${produtoId}`,
    failOnStatusCode: false,
    ...options,
  });
});

Cypress.Commands.add("api_ExcluirProduto", (produtoId, token, options = {}) => {
  return cy.api({
    method: "DELETE",
    url: `${apiUrl()}/produtos/${produtoId}`,
    headers: { Authorization: token },
    failOnStatusCode: false,
    ...options,
  });
});
