/// <reference types="cypress" />

import { gerarProduto } from "../../../support/factories/produto.factory";

describe("[API] Produtos - Cadastrar", () => {
  it("Deve cadastrar um novo produto com sucesso", () => {
    const produto = gerarProduto();

    cy.autenticarViaApi().then(({ token }) => {
      cy.api_CriarProduto(produto, token).then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body.message).to.eq("Cadastro realizado com sucesso");
        expect(response.body._id).to.be.a("string");
      });
    });
  });

  it("Não deve cadastrar produto com usuário não administrador", () => {
    cy.autenticarViaApi({ administrador: "false" }).then(({ token }) => {
      cy.api_CriarProduto(gerarProduto(), token).then((response) => {
        expect(response.status).to.eq(403);
        expect(response.body.message).to.eq("Rota exclusiva para administradores");
      });
    });
  });
});
