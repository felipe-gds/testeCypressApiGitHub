const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    screenshotOnRunFailure: true, 
    trashAssetsBeforeRuns: true,
    setupNodeEvents(on, config) {
    },
  },
});
