import * as selectors from '../selectors/products';

class ProductsPage {
  shouldBeOpen({ path, title }) {
    cy.location('pathname').should('eq', path);
    cy.get(selectors.pageTitle).should('have.text', title);
  }
}

export default new ProductsPage();
