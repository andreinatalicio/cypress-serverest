const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportPageTitle: "cypress-serverest",
    embeddedScreenshots: true,
    inlineAssets: true,
    charts: true,
  },

  e2e: {
    baseUrl: "https://front.serverest.dev",

    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
      return config;
    },

    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",

    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,

    retries: {
      runMode: 2,
      openMode: 0,
    },

    video: true,
    screenshotOnRunFailure: true,

    viewportWidth: 1366,
    viewportHeight: 768,

    env: {
      apiUrl: "https://serverest.dev",
    },

    excludeSpecPattern: ["**/__snapshots__/*", "**/__image_snapshots__/*"],
  },
});
