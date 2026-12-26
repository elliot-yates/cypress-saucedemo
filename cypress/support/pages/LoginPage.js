import * as selectors from '../selectors/login';

class LoginPage {
  visit() {
    cy.visit('/');
  }

  login(username, password) {
    cy.get(selectors.usernameInput).type(username);
    // log: false keeps the password out of the Cypress command log.
    cy.get(selectors.passwordInput).type(password, { log: false });
    cy.get(selectors.loginButton).click();
  }

  // Logs in with the shared password from cypress.env.json.
  loginAs(username) {
    cy.env(['password']).then(({ password }) => {
      if (!password) {
        throw new Error('No password set. See "Set the password" in README.md.');
      }
      this.login(username, password);
    });
  }

  shouldShowError(message) {
    cy.get(selectors.errorMessage).should('have.text', message);
  }
}

export default new LoginPage();
