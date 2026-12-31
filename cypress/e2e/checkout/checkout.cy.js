import customer from '../../fixtures/customer.json';
import messages from '../../fixtures/messages.json';
import tax from '../../fixtures/tax.json';
import users from '../../fixtures/users.json';
import cartPage from '../../support/pages/CartPage';
import checkoutCompletePage from '../../support/pages/CheckoutCompletePage';
import checkoutInformationPage from '../../support/pages/CheckoutInformationPage';
import checkoutOverviewPage from '../../support/pages/CheckoutOverviewPage';
import header from '../../support/pages/components/Header';
import loginPage from '../../support/pages/LoginPage';
import productsPage from '../../support/pages/ProductsPage';

const startCheckout = () => {
  header.openCart();
  cartPage.checkout();
  checkoutInformationPage.shouldBeOpen(messages.checkoutInformation);
};

const submitOrderInformation = () => {
  checkoutInformationPage.submit(customer);
  checkoutOverviewPage.shouldBeOpen(messages.checkoutOverview);
};

describe('Checkout', () => {
  beforeEach(() => {
    loginPage.loginWithSession(users.standard);
    productsPage.visit(messages.products.path);
    productsPage.shouldBeOpen(messages.products);
  });

  describe('Your information', () => {
    const { errors } = messages.checkoutInformation;

    it('continues to the overview with valid details', () => {
      productsPage.addFirstAvailableProduct();
      startCheckout();

      checkoutInformationPage.submit(customer);
      checkoutOverviewPage.shouldBeOpen(messages.checkoutOverview);
    });

    it('requires a first name', () => {
      productsPage.addFirstAvailableProduct();
      startCheckout();

      checkoutInformationPage.submit({ ...customer, firstName: '' });
      checkoutInformationPage.shouldShowError(errors.firstName);
      checkoutInformationPage.shouldBeOpen(messages.checkoutInformation);
    });

    it('requires a last name', () => {
      productsPage.addFirstAvailableProduct();
      startCheckout();

      checkoutInformationPage.submit({ ...customer, lastName: '' });
      checkoutInformationPage.shouldShowError(errors.lastName);
      checkoutInformationPage.shouldBeOpen(messages.checkoutInformation);
    });

    it('requires a postal code', () => {
      productsPage.addFirstAvailableProduct();
      startCheckout();

      checkoutInformationPage.submit({ ...customer, postalCode: '' });
      checkoutInformationPage.shouldShowError(errors.postalCode);
      checkoutInformationPage.shouldBeOpen(messages.checkoutInformation);
    });

    it('closes an error message', () => {
      productsPage.addFirstAvailableProduct();
      startCheckout();
      checkoutInformationPage.continue();
      checkoutInformationPage.shouldShowError(errors.firstName);

      checkoutInformationPage.closeError();
      checkoutInformationPage.shouldNotShowError();
    });

    it('continues after a missing detail is added', () => {
      productsPage.addFirstAvailableProduct();
      startCheckout();
      checkoutInformationPage.submit({ ...customer, postalCode: '' });
      checkoutInformationPage.shouldShowError(errors.postalCode);

      checkoutInformationPage.submit({ postalCode: customer.postalCode });
      checkoutOverviewPage.shouldBeOpen(messages.checkoutOverview);
    });

    it('returns to the cart when cancelled', () => {
      productsPage.addFirstAvailableProduct().then((product) => {
        startCheckout();

        checkoutInformationPage.cancel();
        cartPage.shouldBeOpen(messages.cart);
        cartPage.shouldContainOnly({ ...product, quantity: 1 });
      });
    });
  });

  describe('Overview', () => {
    const { totalLabels } = messages.checkoutOverview;

    it('shows the products being ordered', () => {
      productsPage.addFirstAvailableProducts(2).then(([first, second]) => {
        startCheckout();
        submitOrderInformation();

        checkoutOverviewPage.shouldContainOnly({ ...first, quantity: 1 }, { ...second, quantity: 1 });
      });
    });

    it('shows the payment and shipping information', () => {
      productsPage.addFirstAvailableProduct();
      startCheckout();
      submitOrderInformation();

      checkoutOverviewPage.shouldShowPaymentAndShipping(messages.checkoutOverview);
    });

    it('calculates the totals for one product', () => {
      productsPage.addFirstAvailableProducts(1).then((products) => {
        startCheckout();
        submitOrderInformation();

        checkoutOverviewPage.shouldShowTotals({ products, taxRate: tax.rate, labels: totalLabels });
      });
    });

    it('calculates the totals for several products', () => {
      productsPage.addFirstAvailableProducts(3).then((products) => {
        startCheckout();
        submitOrderInformation();

        checkoutOverviewPage.shouldShowTotals({ products, taxRate: tax.rate, labels: totalLabels });
      });
    });

    it('returns to the products page and keeps the cart when cancelled', () => {
      productsPage.addFirstAvailableProduct();
      startCheckout();
      submitOrderInformation();

      checkoutOverviewPage.cancel();
      productsPage.shouldBeOpen(messages.products);
      header.shouldShowCartCount(1);
    });
  });

  describe('Complete', () => {
    beforeEach(() => {
      productsPage.addFirstAvailableProduct();
      startCheckout();
      submitOrderInformation();
      header.shouldShowCartCount(1);
      checkoutOverviewPage.placeOrder();
      checkoutCompletePage.shouldBeOpen(messages.checkoutComplete);
    });

    it('shows the order confirmation', () => {
      checkoutCompletePage.shouldShowConfirmation(messages.checkoutComplete);
    });

    it('empties the cart', () => {
      header.shouldShowEmptyCart();

      header.openCart();
      cartPage.shouldBeOpen(messages.cart);
      cartPage.shouldBeEmpty();
    });

    it('returns to the products page', () => {
      checkoutCompletePage.backHome();
      productsPage.shouldBeOpen(messages.products);
    });
  });
});
