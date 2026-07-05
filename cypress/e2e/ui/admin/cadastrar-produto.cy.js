/// <reference types="cypress" />

import { gerarProduto } from "../../../support/factories/produto.factory";

describe("[UI] Admin - Cadastrar produtos", () => {
  beforeEach(() => {
    cy.autenticarViaUi();
  });

  it("Deve cadastrar um produto acessando o menu Cadastrar Produtos", () => {
    const produto = gerarProduto();

    cy.ui_AbrirCadastroProdutos();
    cy.url().should("include", "/admin/cadastrarprodutos");

    cy.ui_PreencherCadastroProduto(produto);
    cy.ui_EnviarCadastroProduto();

    cy.url().should("include", "/admin/listarprodutos");
    cy.contains("table tbody tr", produto.nome).should("be.visible");
  });
});
