import * as selectors from '../../selectors/components/menu.selectors';

class Menu {
  // An invisible button covers each menu icon, so click the element around them.
  open() {
    cy.get(selectors.openMenuIcon).parent().click();
  }

  close() {
    cy.get(selectors.closeMenuIcon).parent().click();
  }

  closeWithEscapeKey() {
    cy.press('Escape');
  }

  goToAllItems() {
    cy.get(selectors.allItemsLink).click();
  }

  logout() {
    cy.get(selectors.logoutLink).click();
  }

  resetAppState() {
    cy.get(selectors.resetAppStateLink).click();
  }

  // Cypress can count the closed menu as visible while the page loads, because it
  // sits just off the screen. So also check what the site tells screen readers.
  shouldBeOpen() {
    cy.get(selectors.allItemsLink)
      .should('be.visible')
      .closest(selectors.menuPanel)
      .should('have.attr', 'aria-hidden', 'false');
  }

  shouldBeClosed() {
    cy.get(selectors.allItemsLink).should('not.be.visible');
  }

  // Checks the link without clicking it, so the tests stay on SauceDemo.
  shouldHaveAboutLink(url) {
    cy.get(selectors.aboutLink).should('have.attr', 'href', url);
  }
}

export default new Menu();
