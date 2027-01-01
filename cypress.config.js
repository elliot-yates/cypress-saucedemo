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

      on("before:browser:launch", (browser, launchOptions) => {
        // Turns off Firefox's PDF viewer. In Docker, it can stop Cypress from
        // moving on to the next spec after a PDF downloads.
        if (browser.name === "firefox") {
          launchOptions.preferences["pdfjs.disabled"] = true;
        }

        return launchOptions;
      });
    },
  },
});
