import * as selectors from '../selectors/cart.selectors';
import cartItems from './components/CartItems';

class CartPage {
  shouldBeOpen({ path, title }) {
    cy.location('pathname').should('eq', path);
    cy.get(selectors.pageTitle).should('have.text', title);
  }

  shouldContainOnly(...products) {
    cartItems.shouldContainOnly(...products);
  }

  shouldBeEmpty() {
    cartItems.shouldBeEmpty();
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

  checkout() {
    cy.get(selectors.checkoutButton).click();
  }
}

export default new CartPage();
