import * as selectors from '../selectors/checkoutOverview.selectors';
import { formatCents, toCents, toPrice } from '../utils/prices';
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

  // Works out the totals from the product prices. Uses whole cents to avoid
  // decimal rounding errors.
  shouldShowTotals({ products, taxRate, labels }) {
    const itemTotal = products.reduce((sum, { price }) => sum + toCents(toPrice(price)), 0);
    const tax = Math.round(itemTotal * taxRate);

    cy.get(selectors.itemTotal).should('have.text', labels.itemTotal + formatCents(itemTotal));
    cy.get(selectors.tax).should('have.text', labels.tax + formatCents(tax));
    cy.get(selectors.total).should('have.text', labels.total + formatCents(itemTotal + tax));
  }

  placeOrder() {
    cy.get(selectors.finishButton).click();
  }

  cancel() {
    cy.get(selectors.cancelButton).click();
  }
}

export default new CheckoutOverviewPage();
