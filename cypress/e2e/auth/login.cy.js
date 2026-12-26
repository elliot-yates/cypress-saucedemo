import messages from '../../fixtures/messages.json';
import users from '../../fixtures/users.json';
import loginPage from '../../support/pages/LoginPage';
import productsPage from '../../support/pages/ProductsPage';

describe('Login', () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it('logs in standard_user and lands on the products page', () => {
    loginPage.loginAs(users.standard);
    productsPage.shouldBeOpen(messages.products);
  });

  it('shows an error for a wrong password', () => {
    loginPage.login(users.standard, 'not-the-password');
    loginPage.shouldShowError(messages.login.wrongCredentials);
  });

  it('shows a locked-out error for locked_out_user', () => {
    loginPage.loginAs(users.lockedOut);
    loginPage.shouldShowError(messages.login.lockedOut);
  });
});
