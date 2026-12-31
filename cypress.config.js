const { defineConfig } = require("cypress");
const downloadTasks = require("./cypress/tasks/downloads");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com",
    viewportWidth: 1280,
    viewportHeight: 720,
    retries: {
      runMode: 2,
      openMode: 0,
    },
    setupNodeEvents(on, config) {
      on("task", downloadTasks(config.downloadsFolder));
    },
  },
});
