# cypress-saucedemo

[![Latest Test Run](https://github.com/elliot-yates/cypress-saucedemo/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/elliot-yates/cypress-saucedemo/actions/workflows/tests.yml)

End-to-end tests for SauceDemo (https://www.saucedemo.com), a practice shop site, written with Cypress.

## What's covered

- Login: successful login, wrong password, and locked-out user
- Access: pages stay locked before logging in and after logging out
- Menu: opening and closing, page links, and keeping or resetting the cart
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

This uses Electron, the browser that comes with Cypress. To use another browser you have installed, run `npm run test:chrome`, `npm run test:firefox`, or `npm run test:edge`.

To open the Cypress app instead, run `npm run cy:open`.

To check the code with ESLint, run `npm run lint`.

### With Docker

With [Docker](https://www.docker.com/products/docker-desktop/), you don't need Node or any browsers installed. Set the password first, then run the tests in Chrome, Firefox, and Edge at the same time:

```bash
docker compose up
```

Each browser prints its own results. `exited with code 0` means all of its tests passed.

To run just one browser, use its name:

```bash
docker compose run --rm firefox
```

## GitHub Actions

GitHub Actions runs ESLint, then the tests in Chrome, Firefox, and Edge, on every pull request and every push to `main`.
