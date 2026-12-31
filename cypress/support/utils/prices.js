// Turns "$29.99" into 29.99. Fails on an unexpected format, because a list of
// NaN values would otherwise always look sorted.
export const toPrice = (text) => {
  expect(text).to.match(/^\$\d+(\.\d+)?$/);
  return Number(text.replace('$', ''));
};

// Turns 29.99 into 2999. Adding whole cents avoids decimal rounding errors.
export const toCents = (price) => Math.round(price * 100);

// Turns 2999 into "29.99".
export const formatCents = (cents) => (cents / 100).toFixed(2);

// Works out the order totals, in whole cents, from the product prices.
export const calculateTotals = (products, taxRate) => {
  const itemTotal = products.reduce((sum, { price }) => sum + toCents(toPrice(price)), 0);
  const tax = Math.round(itemTotal * taxRate);

  return { itemTotal, tax, total: itemTotal + tax };
};
