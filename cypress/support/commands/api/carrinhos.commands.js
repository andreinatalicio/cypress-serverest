import { apiUrl } from "../../config";

Cypress.Commands.add("api_CriarCarrinho", (carrinho, token, options = {}) => {
  return cy.api({
    method: "POST",
    url: `${apiUrl()}/carrinhos`,
    body: carrinho,
    headers: { Authorization: token },
    failOnStatusCode: false,
    ...options,
  });
});

Cypress.Commands.add("api_ListarCarrinhos", (filters = {}, options = {}) => {
  return cy.api({
    method: "GET",
    url: `${apiUrl()}/carrinhos`,
    qs: filters,
    failOnStatusCode: false,
    ...options,
  });
});

Cypress.Commands.add("api_CancelarCompra", (token, options = {}) => {
  return cy.api({
    method: "DELETE",
    url: `${apiUrl()}/carrinhos/cancelar-compra`,
    headers: { Authorization: token },
    failOnStatusCode: false,
    ...options,
  });
});
