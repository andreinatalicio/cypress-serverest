import { apiUrl } from "../../config";

Cypress.Commands.add("api_CriarUsuario", (user, options = {}) => {
  return cy.api({
    method: "POST",
    url: `${apiUrl()}/usuarios`,
    body: user,
    failOnStatusCode: false,
    ...options,
  });
});

Cypress.Commands.add("api_ListarUsuarios", (filters = {}, options = {}) => {
  return cy.api({
    method: "GET",
    url: `${apiUrl()}/usuarios`,
    qs: filters,
    failOnStatusCode: false,
    ...options,
  });
});

Cypress.Commands.add("api_ExcluirUsuario", (userId, options = {}) => {
  return cy.api({
    method: "DELETE",
    url: `${apiUrl()}/usuarios/${userId}`,
    failOnStatusCode: false,
    ...options,
  });
});
