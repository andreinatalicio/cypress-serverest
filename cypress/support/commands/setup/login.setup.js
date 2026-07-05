Cypress.Commands.add("autenticarViaApi", (overrides = {}) => {
  return cy.criarUsuario(overrides).then(({ user }) => {
    return cy.api_Login({ email: user.email, password: user.password }).then((response) => {
      expect(response.status, "pré-condição: login").to.eq(200);
      return { user, token: response.body.authorization };
    });
  });
});

Cypress.Commands.add("autenticarViaUi", (overrides = {}) => {
  return cy.criarUsuario(overrides).then(({ user }) => {
    cy.ui_Login({ email: user.email, password: user.password });
    return cy.wrap(user);
  });
});
