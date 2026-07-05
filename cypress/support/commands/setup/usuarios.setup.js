import { gerarUsuario } from "../../factories/usuario.factory";

Cypress.Commands.add("criarUsuario", (overrides = {}) => {
  const user = gerarUsuario(overrides);
  return cy.api_CriarUsuario(user).then((response) => {
    expect(response.status, "pré-condição: criação de usuário").to.eq(201);
    return { user, id: response.body._id };
  });
});

Cypress.Commands.add("limparUsuarios", () => {
  cy.api_ListarUsuarios().then((response) => {
    response.body.usuarios
      .filter((user) => user.email.startsWith("cypress-serverest-challenge-"))
      .forEach((user) => cy.api_ExcluirUsuario(user._id));
  });
});
