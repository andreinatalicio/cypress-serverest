/// <reference types="cypress" />

describe("[UI] Auth - Logout", () => {
  it("Deve encerrar a sessão do administrador ao fazer logout", () => {
    cy.autenticarViaUi();
    cy.url().should("include", "/admin/home");

    cy.ui_Logout();

    cy.url().should("include", "/login");
    cy.get('[data-testid="entrar"]').should("be.visible");

    cy.visit("/admin/home");
    cy.url().should("include", "/login");
  });
});
