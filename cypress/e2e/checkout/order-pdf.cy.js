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
import orderReceipt from '../../support/pages/OrderReceipt';
import productsPage from '../../support/pages/ProductsPage';

describe('Order PDF', () => {
  let products;
  let orderTime;

  beforeEach(() => {
    orderReceipt.deleteOldReceipts();

    loginPage.loginWithSession(users.standard);
    productsPage.visit(messages.products.path);
    productsPage.shouldBeOpen(messages.products);
    productsPage.addFirstAvailableProducts(2).then((addedProducts) => {
      products = addedProducts;
    });

    header.openCart();
    cartPage.checkout();
    checkoutInformationPage.submit(customer);
    checkoutOverviewPage.placeOrder().then((time) => {
      orderTime = time;
    });

    checkoutCompletePage.shouldBeOpen(messages.checkoutComplete);
    checkoutCompletePage.generatePdf();
    orderReceipt.waitForDownload();
  });

  it('downloads a receipt named after the order time', () => {
    orderReceipt.shouldBeNamedAfter(orderTime);
    orderReceipt.shouldShowTitle(messages.orderReceipt.title);
  });

  it('shows the customer', () => {
    orderReceipt.shouldShowCustomer(customer);
  });

  it('shows the products that were ordered', () => {
    orderReceipt.shouldContainOnly(products, messages.orderReceipt);
  });

  it('shows the order totals', () => {
    orderReceipt.shouldShowTotals({
      products,
      taxRate: tax.rate,
      labels: messages.orderReceipt.totalLabels,
    });
  });
});
