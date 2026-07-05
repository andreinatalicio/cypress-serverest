import baseUser from "../../fixtures/usuario.json";

export const gerarUsuario = (overrides = {}) => {
  const uniqueSuffix = `${Date.now()}${Cypress._.random(0, 9999)}`;
  return {
    ...baseUser,
    email: `cypress-serverest-challenge-${uniqueSuffix}@cypress-serverest-challenge.com`,
    ...overrides,
  };
};
