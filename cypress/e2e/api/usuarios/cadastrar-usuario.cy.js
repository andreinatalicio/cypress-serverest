/// <reference types="cypress" />

import { gerarUsuario } from "../../../support/factories/usuario.factory";

describe("[API] Usuários - Cadastrar", () => {
  it("Deve cadastrar um novo usuário com sucesso", () => {
    const user = gerarUsuario();

    cy.api_CriarUsuario(user).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body.message).to.eq("Cadastro realizado com sucesso");
      expect(response.body._id).to.be.a("string");
    });
  });

  it("Não deve cadastrar usuário com email já utilizado", () => {
    cy.criarUsuario().then(({ user }) => {
      cy.api_CriarUsuario(user).then((response) => {
        expect(response.status).to.eq(400);
        expect(response.body.message).to.eq("Este email já está sendo usado");
      });

      cy.api_ListarUsuarios({ email: user.email }).then((response) => {
        expect(response.body.quantidade).to.eq(1);
      });
    });
  });
});
