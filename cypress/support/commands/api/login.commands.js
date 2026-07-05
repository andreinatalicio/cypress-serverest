import { apiUrl } from "../../config";

Cypress.Commands.add("api_Login", (credentials, options = {}) => {
  return cy.api({
    method: "POST",
    url: `${apiUrl()}/login`,
    body: credentials,
    failOnStatusCode: false,
    ...options,
  });
});
