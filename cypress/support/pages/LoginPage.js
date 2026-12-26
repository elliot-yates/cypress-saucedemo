import * as selectors from '../selectors/login.selectors';

// Cookie the site sets after a successful login.
const sessionCookie = 'session-username';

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

  // Logs in once, then reuses the saved login in later tests. Cypress logs in
  // again if the cookie is missing or has expired.
  loginWithSession(username) {
    cy.session(
      username,
      () => {
        this.visit();
        this.loginAs(username);
      },
      {
        validate: () => {
          cy.getCookie(sessionCookie).should('have.property', 'value', username);
        },
      },
    );
  }

  shouldShowError(message) {
    cy.get(selectors.errorMessage).should('have.text', message);
  }
}

export default new LoginPage();
