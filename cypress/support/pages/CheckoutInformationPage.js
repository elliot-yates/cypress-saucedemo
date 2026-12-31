import * as selectors from '../selectors/checkoutInformation.selectors';

class CheckoutInformationPage {
  shouldBeOpen({ path, title }) {
    cy.location('pathname').should('eq', path);
    cy.get(selectors.pageTitle).should('have.text', title);
  }

  // Only fills in the fields it is given, so tests can leave one out.
  fillIn({ firstName, lastName, postalCode }) {
    if (firstName) cy.get(selectors.firstNameInput).type(firstName);
    if (lastName) cy.get(selectors.lastNameInput).type(lastName);
    if (postalCode) cy.get(selectors.postalCodeInput).type(postalCode);
  }

  continue() {
    cy.get(selectors.continueButton).click();
  }

  submit(customer) {
    this.fillIn(customer);
    this.continue();
  }

  cancel() {
    cy.get(selectors.cancelButton).click();
  }

  closeError() {
    cy.get(selectors.closeErrorButton).click();
  }

  shouldShowError(message) {
    cy.get(selectors.errorMessage).should('have.text', message);
  }

  shouldNotShowError() {
    cy.get(selectors.errorMessage).should('not.exist');
  }
}

export default new CheckoutInformationPage();
