const js = require("@eslint/js");
const cypress = require("eslint-plugin-cypress");
const prettier = require("eslint-config-prettier");
const globals = require("globals");

module.exports = [
  {
    ignores: [
      "node_modules/",
      "cypress/videos/",
      "cypress/screenshots/",
      "cypress/downloads/",
      "cypress/reports/",
    ],
  },

  js.configs.recommended,

  {
    files: ["*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "commonjs",
      globals: { ...globals.node },
    },
  },

  {
    files: ["cypress/**/*.js"],
    plugins: cypress.configs.recommended.plugins,
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: {
        ...globals.node,
        ...cypress.configs.globals.languageOptions.globals,
      },
    },
    rules: {
      ...cypress.configs.recommended.rules,
      "no-unused-vars": "error",
      "no-console": "off",
    },
  },

  prettier,
];
