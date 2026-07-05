/// <reference types="cypress" />

describe("[UI] Loja - Lista de compras", () => {
  let produto;

  beforeEach(() => {
    cy.criarProduto().then((res) => {
      produto = res.produto;
    });
    cy.autenticarViaUi({ administrador: "false" });
    cy.url().should("include", "/home");
  });

  it("Deve adicionar um produto à lista de compras", () => {
    cy.ui_PesquisarProduto(produto.nome);
    cy.ui_AdicionarNaLista();

    cy.url().should("include", "/minhaListaDeProdutos");
    cy.contains("h1", "Lista de Compras").should("be.visible");
    cy.ui_ItemDaLista(produto.nome).should("be.visible");
  });
});
