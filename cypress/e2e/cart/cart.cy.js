import messages from '../../fixtures/messages.json';
import users from '../../fixtures/users.json';
import cartPage from '../../support/pages/CartPage';
import header from '../../support/pages/components/Header';
import loginPage from '../../support/pages/LoginPage';
import productsPage from '../../support/pages/ProductsPage';

describe('Cart', () => {
  beforeEach(() => {
    loginPage.loginWithSession(users.standard);
    productsPage.visit(messages.products.path);
    productsPage.shouldBeOpen(messages.products);
  });

  it('is empty when nothing has been added', () => {
    header.openCart();

    cartPage.shouldBeOpen(messages.cart);
    cartPage.shouldBeEmpty();
    header.shouldShowEmptyCart();
  });

  it('shows the product that was added', () => {
    productsPage.addFirstAvailableProduct().then((product) => {
      header.openCart();

      cartPage.shouldBeOpen(messages.cart);
      cartPage.shouldContainOnly({ ...product, quantity: 1 });
    });
  });

  it('shows every product that was added', () => {
    productsPage.addFirstAvailableProduct().then((first) => {
      productsPage.addFirstAvailableProduct().then((second) => {
        header.openCart();

        cartPage.shouldContainOnly({ ...first, quantity: 1 }, { ...second, quantity: 1 });
        header.shouldShowCartCount(2);
      });
    });
  });

  it('removes a product', () => {
    productsPage.addFirstAvailableProduct().then((product) => {
      header.openCart();
      cartPage.shouldContainOnly({ ...product, quantity: 1 });
      header.shouldShowCartCount(1);

      cartPage.removeFirstProduct();
      cartPage.shouldBeEmpty();
      header.shouldShowEmptyCart();
    });
  });

  it('keeps the other product when one is removed', () => {
    productsPage.addFirstAvailableProduct();
    productsPage.addFirstAvailableProduct().then((second) => {
      header.openCart();
      header.shouldShowCartCount(2);

      cartPage.removeFirstProduct();
      cartPage.shouldContainOnly({ ...second, quantity: 1 });
      header.shouldShowCartCount(1);
    });
  });

  it('lets a removed product be added again', () => {
    productsPage.addFirstAvailableProduct().then((product) => {
      header.openCart();
      cartPage.removeFirstProduct();
      cartPage.shouldBeEmpty();

      cartPage.continueShopping();
      productsPage.shouldBeOpen(messages.products);
      productsPage.addFirstAvailableProduct();
      header.openCart();
      cartPage.shouldContainOnly({ ...product, quantity: 1 });
    });
  });

  it('keeps the product after a page refresh', () => {
    productsPage.addFirstAvailableProduct().then((product) => {
      header.openCart();
      cartPage.shouldBeOpen(messages.cart);

      cartPage.refresh();
      cartPage.shouldBeOpen(messages.cart);
      cartPage.shouldContainOnly({ ...product, quantity: 1 });
      header.shouldShowCartCount(1);
    });
  });

  it('keeps the product in the cart after continuing to shop', () => {
    productsPage.addFirstAvailableProduct();
    header.openCart();
    cartPage.shouldBeOpen(messages.cart);

    cartPage.continueShopping();
    productsPage.shouldBeOpen(messages.products);
    header.shouldShowCartCount(1);
  });
});
