import messages from '../../fixtures/messages.json';
import users from '../../fixtures/users.json';
import header from '../../support/pages/components/Header';
import loginPage from '../../support/pages/LoginPage';
import productsPage from '../../support/pages/ProductsPage';

const { sortOptions } = messages.products;

describe('Products', () => {
  beforeEach(() => {
    loginPage.loginWithSession(users.standard);
    productsPage.visit(messages.products.path);
    productsPage.shouldBeOpen(messages.products);
  });

  describe('Sorting', () => {
    it('sorts by name, A to Z', () => {
      // A to Z is the default, so change the order first.
      productsPage.sortBy(sortOptions.nameDescending);
      productsPage.shouldBeSortedByNameDescending();

      productsPage.sortBy(sortOptions.nameAscending);
      productsPage.shouldBeSortedByNameAscending();
    });

    it('sorts by name, Z to A', () => {
      productsPage.sortBy(sortOptions.nameDescending);
      productsPage.shouldBeSortedByNameDescending();
    });

    it('sorts by price, low to high', () => {
      productsPage.sortBy(sortOptions.priceAscending);
      productsPage.shouldBeSortedByPriceAscending();
    });

    it('sorts by price, high to low', () => {
      productsPage.sortBy(sortOptions.priceDescending);
      productsPage.shouldBeSortedByPriceDescending();
    });
  });

  describe('Cart badge', () => {
    it('shows 1 after adding a product', () => {
      header.shouldShowEmptyCart();
      productsPage.addFirstAvailableProduct();
      header.shouldShowCartCount(1);
    });

    it('disappears after removing the only product', () => {
      productsPage.addFirstAvailableProduct();
      header.shouldShowCartCount(1);

      productsPage.removeFirstProductInCart();
      header.shouldShowEmptyCart();
    });
  });
});
