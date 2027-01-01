import messages from '../../fixtures/messages.json';
import users from '../../fixtures/users.json';
import cartPage from '../../support/pages/CartPage';
import header from '../../support/pages/components/Header';
import menu from '../../support/pages/components/Menu';
import loginPage from '../../support/pages/LoginPage';
import productsPage from '../../support/pages/ProductsPage';

describe('Menu', () => {
  beforeEach(() => {
    loginPage.loginWithSession(users.standard);
    productsPage.visit(messages.products.path);
    productsPage.shouldBeOpen(messages.products);
  });

  it('opens and closes', () => {
    menu.shouldBeClosed();

    menu.open();
    menu.shouldBeOpen();

    menu.close();
    menu.shouldBeClosed();
  });

  it('closes with the Escape key', () => {
    menu.open();
    menu.shouldBeOpen();

    menu.closeWithEscapeKey();
    menu.shouldBeClosed();
  });

  it('returns to the products page from All Items', () => {
    header.openCart();
    cartPage.shouldBeOpen(messages.cart);

    menu.open();
    menu.goToAllItems();
    productsPage.shouldBeOpen(messages.products);
  });

  it('links to the Sauce Labs website from About', () => {
    menu.open();
    menu.shouldBeOpen();
    menu.shouldHaveAboutLink(messages.menu.aboutUrl);
  });

  it('keeps the cart after logging out and back in', () => {
    productsPage.addFirstAvailableProduct().then((product) => {
      menu.open();
      menu.logout();
      loginPage.shouldBeOpen(messages.login);

      loginPage.loginAs(users.standard);
      productsPage.shouldBeOpen(messages.products);

      header.openCart();
      cartPage.shouldContainOnly({ ...product, quantity: 1 });
    });
  });

  it('empties the cart with Reset App State', () => {
    productsPage.addFirstAvailableProduct();
    header.shouldShowCartCount(1);

    menu.open();
    menu.resetAppState();
    header.shouldShowEmptyCart();

    header.openCart();
    cartPage.shouldBeOpen(messages.cart);
    cartPage.shouldBeEmpty();
  });
});
