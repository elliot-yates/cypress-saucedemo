import messages from '../../fixtures/messages.json';
import users from '../../fixtures/users.json';
import menu from '../../support/pages/components/Menu';
import loginPage from '../../support/pages/LoginPage';
import productsPage from '../../support/pages/ProductsPage';

const pagesThatNeedLogin = [
  messages.products,
  messages.productDetails,
  messages.cart,
  messages.checkoutInformation,
  messages.checkoutOverview,
  messages.checkoutComplete,
  messages.dynamicCatalogLazyLoad,
  messages.dynamicCatalogSpinner,
  messages.dynamicCatalogSlider,
];

const shouldBeSentToLogin = (path) => {
  loginPage.shouldShowError(messages.login.notLoggedIn.replace('{path}', path));
  loginPage.shouldBeOpen(messages.login);
};

describe('Access', () => {
  describe('Without logging in', () => {
    pagesThatNeedLogin.forEach(({ path }) => {
      it(`can't open ${path}`, () => {
        loginPage.tryToOpen(path);
        shouldBeSentToLogin(path);
      });
    });
  });

  describe('After logging out', () => {
    const { path } = messages.products;

    beforeEach(() => {
      loginPage.loginWithSession(users.standard);
      productsPage.visit(path);
      productsPage.shouldBeOpen(messages.products);

      menu.open();
      menu.logout();
      loginPage.shouldBeOpen(messages.login);
    });

    it("can't open the products page", () => {
      loginPage.tryToOpen(path);
      shouldBeSentToLogin(path);
    });

    it("can't return to the products page with the browser's Back button", () => {
      loginPage.pressBrowserBackButton();
      shouldBeSentToLogin(path);
    });
  });
});
