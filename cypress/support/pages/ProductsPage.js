import * as selectors from '../selectors/products.selectors';
import { toPrice } from '../utils/prices';

const compareNames = (a, b) => a.localeCompare(b);
const comparePrices = (a, b) => a - b;
const getTexts = ($items) => [...$items].map((item) => item.textContent);

class ProductsPage {
  // The site serves this page with a 404 status when it is opened directly,
  // so follow visit() with shouldBeOpen() to prove it loaded.
  visit(path) {
    cy.visit(path, { failOnStatusCode: false });
  }

  shouldBeOpen({ path, title }) {
    cy.location('pathname').should('eq', path);
    cy.get(selectors.pageTitle).should('have.text', title);
  }

  // Saves the product names first, so the order checks can spot missing products.
  sortBy(option) {
    cy.get(selectors.productName).then(getTexts).as('namesBeforeSort');
    cy.get(selectors.sortDropdown).select(option);
  }

  shouldBeSortedByNameAscending() {
    this.shouldBeInOrder(selectors.productName, String, compareNames);
  }

  shouldBeSortedByNameDescending() {
    this.shouldBeInOrder(selectors.productName, String, (a, b) => compareNames(b, a));
  }

  shouldBeSortedByPriceAscending() {
    this.shouldBeInOrder(selectors.productPrice, toPrice, comparePrices);
  }

  shouldBeSortedByPriceDescending() {
    this.shouldBeInOrder(selectors.productPrice, toPrice, (a, b) => comparePrices(b, a));
  }

  // Call after sortBy(). Checks that every product is still listed, then compares
  // the values on the page with a sorted copy of themselves.
  shouldBeInOrder(selector, parse, compare) {
    cy.get('@namesBeforeSort').then((namesBefore) => {
      cy.get(selectors.product).should(($products) => {
        const names = getTexts($products.find(selectors.productName));
        const values = getTexts($products.find(selector)).map((text) => parse(text));

        expect(names).to.have.length.greaterThan(1);
        expect(names).to.have.members(namesBefore);
        expect(values).to.have.length(names.length);
        expect(values).to.deep.equal([...values].sort(compare));
      });
    });
  }

  // Adds the first available product and yields its name and price.
  addFirstAvailableProduct() {
    return cy.get(selectors.addToCartButton).first().then(($button) => {
      const $product = $button.closest(selectors.product);
      const product = {
        name: $product.find(selectors.productName).text(),
        price: $product.find(selectors.productPrice).text(),
      };

      cy.wrap($button).click();
      return cy.wrap(product);
    });
  }

  // Adds several different products and yields a list of their names and prices.
  addFirstAvailableProducts(count) {
    const products = [];

    for (let i = 0; i < count; i++) {
      this.addFirstAvailableProduct().then((product) => {
        products.push(product);
      });
    }

    return cy.wrap(products);
  }

  removeFirstProductInCart() {
    cy.get(selectors.removeButton).first().click();
  }
}

export default new ProductsPage();
