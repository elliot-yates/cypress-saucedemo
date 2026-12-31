const fs = require('fs');
const path = require('path');
const { setTimeout: wait } = require('timers/promises');

const TEN_SECONDS = 10000;

const findReceipts = (folder) => {
  const files = fs.existsSync(folder) ? fs.readdirSync(folder) : [];
  return files.filter((file) => file.startsWith('swag-labs-order') && file.endsWith('.pdf'));
};

// These run in Node, because tests in the browser can't read your files.
module.exports = (folder) => ({
  // Stops an old receipt from making a test pass. Leaves other files alone.
  deleteReceipts() {
    findReceipts(folder).forEach((file) => fs.unlinkSync(path.join(folder, file)));
    return null;
  },

  // Keeps looking until the receipt has downloaded, because cy.task() doesn't retry.
  async readReceipt() {
    const { extractText } = await import('unpdf');
    const deadline = Date.now() + TEN_SECONDS;

    while (Date.now() < deadline) {
      const [name] = findReceipts(folder);
      const pdf = name && fs.readFileSync(path.join(folder, name));

      // Every complete PDF ends with this marker.
      if (pdf && pdf.includes('%%EOF')) {
        const { text } = await extractText(new Uint8Array(pdf), { mergePages: true });
        return { name, lines: text.split('\n') };
      }

      await wait(200);
    }

    throw new Error('No receipt was downloaded within 10 seconds.');
  },
});
