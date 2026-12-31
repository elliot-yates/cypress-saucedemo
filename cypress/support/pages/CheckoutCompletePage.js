import * as selectors from '../selectors/checkoutComplete.selectors';

class CheckoutCompletePage {
  shouldBeOpen({ path, title }) {
    cy.location('pathname').should('eq', path);
    cy.get(selectors.pageTitle).should('have.text', title);
  }

  shouldShowConfirmation({ header, text }) {
    cy.get(selectors.confirmationHeader).should('have.text', header);
    cy.get(selectors.confirmationText).should('have.text', text);
  }

  generatePdf() {
    cy.get(selectors.generatePdfButton).click();
  }

  backHome() {
    cy.get(selectors.backHomeButton).click();
  }
}

export default new CheckoutCompletePage();
