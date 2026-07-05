/// <reference types="cypress" />

describe("[API] Login - Autenticar", () => {
  it("Deve realizar login com credenciais válidas e retornar o token", () => {
    cy.criarUsuario().then(({ user }) => {
      cy.api_Login({ email: user.email, password: user.password }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.message).to.eq("Login realizado com sucesso");
        expect(response.body.authorization)
          .to.be.a("string")
          .and.match(/^Bearer /);
      });
    });
  });
});
