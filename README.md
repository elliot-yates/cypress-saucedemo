# cypress-saucedemo

End-to-end tests for SauceDemo (https://www.saucedemo.com), a practice shop site, written with Cypress.

Work in progress.

## Set the password

The tests read the SauceDemo password from `cypress.env.json`, which Git ignores.

1. Copy the example file:

   ```bash
   cp cypress.env.example.json cypress.env.json
   ```

2. Open `cypress.env.json` and replace the placeholder with the password shown on the [SauceDemo login page](https://www.saucedemo.com).
