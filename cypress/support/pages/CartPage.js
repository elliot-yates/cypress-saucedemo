import * as selectors from '../selectors/cart.selectors';

class CartPage {
  shouldBeOpen({ path, title }) {
    cy.location('pathname').should('eq', path);
    cy.get(selectors.pageTitle).should('have.text', title);
  }

  // Pass one or more products. Fails if any are missing or extra, in any order.
  shouldContainOnly(...products) {
    cy.get(selectors.cartItem).should(($items) => {
      const productsInCart = [...$items].map((item) => {
        const $item = Cypress.$(item);
        return {
          name: $item.find(selectors.itemName).text(),
          price: $item.find(selectors.itemPrice).text(),
          quantity: Number($item.find(selectors.itemQuantity).text()),
        };
      });

      expect(productsInCart).to.have.deep.members(products);
    });
  }

  shouldBeEmpty() {
    cy.get(selectors.cartItem).should('not.exist');
  }

  removeFirstProduct() {
    cy.get(selectors.removeButton).first().click();
  }

  refresh() {
    cy.reload();
  }

  continueShopping() {
    cy.get(selectors.continueShoppingButton).click();
  }
}

export default new CartPage();
