# cypress-saucedemo

[![Latest Test Run](https://github.com/elliot-yates/cypress-saucedemo/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/elliot-yates/cypress-saucedemo/actions/workflows/tests.yml)

End-to-end tests for SauceDemo (https://www.saucedemo.com), a practice shop site, written with Cypress.

## What's covered

- Login: successful login, wrong password, and locked-out user
- Products: sorting by name and price, and the cart badge
- Cart: product details, removing a product, and continuing to shop
- Checkout: customer details, order totals, and placing an order
- PDF receipt: filename, customer, products, and pricing total details

## Set the password

The tests read the SauceDemo password from `cypress.env.json`, which Git ignores.

1. Copy the example file:

   ```bash
   cp cypress.env.example.json cypress.env.json
   ```

2. Open `cypress.env.json` and replace the placeholder with the password shown on the [SauceDemo login page](https://www.saucedemo.com).

## Run the tests

You need Node 22. Set the password first, then:

```bash
npm ci
npm test
```

To open the Cypress app instead, run `npm run cy:open`.

To check the code with ESLint, run `npm run lint`.

GitHub Actions runs ESLint and the tests on every pull request and every push to `main`.
