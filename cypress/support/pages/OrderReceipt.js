import { calculateTotals, formatCents } from '../utils/prices';

// How far apart the order time and the time in the filename can be.
const ALLOWED_DIFFERENCE = 5000;

// The PDF receipt downloaded from the checkout complete page.
class OrderReceipt {
  deleteOldReceipts() {
    cy.task('deleteReceipts');
  }

  // Call before the checks below, which all read the saved receipt.
  waitForDownload() {
    cy.task('readReceipt').as('receipt');
  }

  // The filename holds the order time in UTC, for example
  // swag-labs-order-2026-01-31_09-30-00.pdf.
  shouldBeNamedAfter(orderTime) {
    cy.get('@receipt').then(({ name }) => {
      expect(name).to.match(/^swag-labs-order-.+\.pdf$/);

      const [year, month, day, hours, minutes, seconds] = name.match(/\d+/g);
      const timeInName = Date.UTC(year, month - 1, day, hours, minutes, seconds);
      expect(timeInName).to.be.closeTo(orderTime, ALLOWED_DIFFERENCE);
    });
  }

  shouldShowTitle(title) {
    cy.get('@receipt').then(({ lines }) => {
      expect(lines).to.include(title);
    });
  }

  shouldShowCustomer({ firstName, lastName, postalCode }) {
    cy.get('@receipt').then(({ lines }) => {
      expect(lines).to.include.members([`${firstName} ${lastName}`, postalCode]);
    });
  }

  // Reads the lines between the table heading and the item total, so it fails
  // if any products are missing or extra.
  shouldContainOnly(products, { productsHeading, totalLabels }) {
    cy.get('@receipt').then(({ lines }) => {
      const start = lines.indexOf(productsHeading) + 1;
      const end = lines.findIndex((line) => line.startsWith(totalLabels.itemTotal));
      const expected = products.map(({ name, price }) => `${name} ${price}`);

      expect(lines.slice(start, end)).to.have.members(expected);
    });
  }

  shouldShowTotals({ products, taxRate, labels }) {
    const { itemTotal, tax, total } = calculateTotals(products, taxRate);

    cy.get('@receipt').then(({ lines }) => {
      expect(lines).to.include.members([
        labels.itemTotal + formatCents(itemTotal),
        labels.tax + formatCents(tax),
        labels.total + formatCents(total),
      ]);
    });
  }
}

export default new OrderReceipt();
