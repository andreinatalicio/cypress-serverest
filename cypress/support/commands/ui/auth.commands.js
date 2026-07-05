const seletores = {
  email: '[data-testid="email"]',
  senha: '[data-testid="senha"]',
  entrar: '[data-testid="entrar"]',
  logout: '[data-testid="logout"]',
  nome: '[data-testid="nome"]',
  password: '[data-testid="password"]',
  administrador: '[data-testid="checkbox"]',
  cadastrar: '[data-testid="cadastrar"]',
};

Cypress.Commands.add("ui_VisitarLogin", () => {
  cy.visit("/login");
});

Cypress.Commands.add("ui_Login", (credentials) => {
  cy.ui_VisitarLogin();
  cy.get(seletores.email).type(credentials.email);
  cy.get(seletores.senha).type(credentials.password);
  cy.get(seletores.entrar).click();
  cy.location("pathname").should("not.eq", "/login");
});

Cypress.Commands.add("ui_Logout", () => {
  cy.get(seletores.logout).click();
});

Cypress.Commands.add("ui_VisitarCadastro", () => {
  cy.visit("/cadastrarusuarios");
});

Cypress.Commands.add("ui_PreencherCadastro", (user) => {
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

Cypress.Commands.add("ui_CadastrarUsuario", (user) => {
  cy.ui_VisitarCadastro();
  cy.ui_PreencherCadastro(user);
  cy.get(seletores.cadastrar).click();
});
