Cypress.Commands.add("limparCarrinhos", () => {
  cy.api_ListarCarrinhos().then((respostaCarrinhos) => {
    const idsComCarrinho = new Set(
      respostaCarrinhos.body.carrinhos.map((carrinho) => carrinho.idUsuario)
    );

    if (idsComCarrinho.size === 0) return;

    cy.api_ListarUsuarios().then((respostaUsuarios) => {
      respostaUsuarios.body.usuarios
        .filter(
          (usuario) =>
            usuario.email.startsWith("cypress-serverest-challenge-") &&
            idsComCarrinho.has(usuario._id)
        )
        .forEach((usuario) => {
          cy.api_Login({ email: usuario.email, password: usuario.password }).then((login) => {
            if (login.status === 200) cy.api_CancelarCompra(login.body.authorization);
          });
        });
    });
  });
});
