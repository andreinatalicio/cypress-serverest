const seletores = {
  menuCadastrarUsuarios: '[data-testid="cadastrar-usuarios"]',
  nome: '[data-testid="nome"]',
  email: '[data-testid="email"]',
  password: '[data-testid="password"]',
  administrador: '[data-testid="checkbox"]',
  cadastrar: '[data-testid="cadastrarUsuario"]',
};

Cypress.Commands.add("ui_AbrirCadastroUsuarios", () => {
  cy.get(seletores.menuCadastrarUsuarios).click();
});

Cypress.Commands.add("ui_PreencherCadastroAdmin", (user) => {
  cy.get(seletores.nome).clear();
  cy.get(seletores.nome).type(user.nome);
  cy.get(seletores.email).clear();
  cy.get(seletores.email).type(user.email);
  cy.get(seletores.password).clear();
  cy.get(seletores.password).type(user.password);
  if (user.administrador === "true") {
    cy.get(seletores.administrador).check();
  }
});

Cypress.Commands.add("ui_EnviarCadastroAdmin", () => {
  cy.get(seletores.cadastrar).click();
});
