/// <reference types="cypress" />

import { gerarCarrinho } from "../../../support/factories/carrinho.factory";

describe("[API] Carrinhos - Cadastrar", () => {
  it("Deve reduzir o estoque do produto ao cadastrar o carrinho", () => {
    cy.criarProduto().then(({ id, produto, token }) => {
      cy.api_CriarCarrinho(gerarCarrinho(id, 3), token).then((response) => {
        expect(response.status).to.eq(201);
      });

      cy.api_BuscarProdutoPorId(id).then((response) => {
        expect(response.body.quantidade).to.eq(produto.quantidade - 3);
      });
    });
  });
});
