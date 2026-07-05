/// <reference types="cypress" />

import { gerarUsuario } from "../../../support/factories/usuario.factory";

describe("[UI] Auth - Cadastro público", () => {
  it("Deve cadastrar um administrador com redirecionamento para a home admin", () => {
    const user = gerarUsuario({ administrador: "true" });

    cy.ui_CadastrarUsuario(user);

    cy.contains("Cadastro realizado com sucesso").should("be.visible");
    cy.url().should("include", "/admin/home");
    cy.contains(`Bem Vindo ${user.nome}`).should("be.visible");
  });

  it("Deve cadastrar um usuário comum com redirecionamento para a loja", () => {
    const user = gerarUsuario({ administrador: "false" });

    cy.ui_CadastrarUsuario(user);

    cy.url().should("include", "/home");
    cy.contains("Serverest Store").should("be.visible");
  });
});
