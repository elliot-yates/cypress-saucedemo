import * as selectors from '../selectors/checkoutOverview.selectors';
import { calculateTotals, formatCents } from '../utils/prices';
import cartItems from './components/CartItems';

class CheckoutOverviewPage {
  shouldBeOpen({ path, title }) {
    cy.location('pathname').should('eq', path);
    cy.get(selectors.pageTitle).should('have.text', title);
  }

  shouldContainOnly(...products) {
    cartItems.shouldContainOnly(...products);
  }

  shouldShowPaymentAndShipping({ payment, shipping }) {
    cy.get(selectors.paymentInformation).should('have.text', payment);
    cy.get(selectors.shippingInformation).should('have.text', shipping);
  }

  shouldShowTotals({ products, taxRate, labels }) {
    const { itemTotal, tax, total } = calculateTotals(products, taxRate);

    cy.get(selectors.itemTotal).should('have.text', labels.itemTotal + formatCents(itemTotal));
    cy.get(selectors.tax).should('have.text', labels.tax + formatCents(tax));
    cy.get(selectors.total).should('have.text', labels.total + formatCents(total));
  }

  // Yields the time the order was placed.
  placeOrder() {
    cy.get(selectors.finishButton).click();
    // Read the time inside .then(), so it runs after the click.
    return cy.wrap(null).then(() => Date.now());
  }

  cancel() {
    cy.get(selectors.cancelButton).click();
  }
}

export default new CheckoutOverviewPage();
