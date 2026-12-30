import * as selectors from '../../selectors/components/header.selectors';

class Header {
  openCart() {
    cy.get(selectors.cartLink).click();
  }

  shouldShowCartCount(count) {
    cy.get(selectors.cartBadge).should('have.text', String(count));
  }

  // The site removes the badge completely when the cart is empty.
  shouldShowEmptyCart() {
    cy.get(selectors.cartBadge).should('not.exist');
  }
}

export default new Header();
