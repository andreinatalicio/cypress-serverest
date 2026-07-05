/// <reference types="cypress" />

import { gerarUsuario } from "../../../support/factories/usuario.factory";

describe("[UI] Admin - Cadastrar usuários", () => {
  it("Deve cadastrar um usuário comum acessando o menu Cadastrar Usuários", () => {
    const novoUsuario = gerarUsuario({ administrador: "false" });

    cy.autenticarViaUi();
    cy.url().should("include", "/admin/home");

    cy.ui_AbrirCadastroUsuarios();
    cy.url().should("include", "/admin/cadastrarusuarios");

    cy.ui_PreencherCadastroAdmin(novoUsuario);
    cy.ui_EnviarCadastroAdmin();

    cy.url().should("include", "/admin/listarusuarios");
    cy.contains("tr", novoUsuario.email).should("contain", "false");
  });
});
