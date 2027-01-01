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

  // For pages that need a login, where the site should send you back here.
  // It serves them with a 404 status when they are opened directly.
  tryToOpen(path) {
    cy.visit(path, { failOnStatusCode: false });
  }

  pressBrowserBackButton() {
    cy.go('back');
  }

  shouldBeOpen({ path }) {
    cy.location('pathname').should('eq', path);
    cy.get(selectors.loginButton).should('be.visible');
  }

  shouldShowError(message) {
    cy.get(selectors.errorMessage).should('have.text', message);
  }
}

export default new LoginPage();
