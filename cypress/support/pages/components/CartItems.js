import * as selectors from '../../selectors/components/cartItems.selectors';

// The product list shown on both the cart page and the checkout overview.
class CartItems {
  // Pass one or more products. Fails if any are missing or extra, in any order.
  shouldContainOnly(...products) {
    cy.get(selectors.cartItem).should(($items) => {
      const productsInCart = [...$items].map((item) => ({
        name: item.querySelector(selectors.itemName).textContent,
        price: item.querySelector(selectors.itemPrice).textContent,
        quantity: Number(item.querySelector(selectors.itemQuantity).textContent),
      }));

      expect(productsInCart).to.have.deep.members(products);
    });
  }

  shouldBeEmpty() {
    cy.get(selectors.cartItem).should('not.exist');
  }
}

export default new CartItems();
