import js from '@eslint/js';
import pluginCypress from 'eslint-plugin-cypress';
import { defineConfig } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
  js.configs.recommended,

  // These files run in Node, not the browser.
  {
    files: ['cypress.config.js', 'cypress/tasks/**/*.js'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
  },

  // Cypress best practices.
  {
    files: ['cypress/{e2e,support}/**/*.js'],
    extends: [pluginCypress.configs.recommended],
    rules: {
      'cypress/no-debug': 'error',
      'cypress/no-force': 'error',
      'cypress/no-pause': 'error',
    },
  },

  // Framework rule: import fixtures instead of using cy.fixture().
  {
    files: ['cypress/{e2e,support}/**/*.js'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'CallExpression[callee.object.name="cy"][callee.property.name="fixture"]',
          message: 'Import the fixture file instead of using cy.fixture().',
        },
      ],
    },
  },

  // Framework rule: specs only call page class methods.
  {
    files: ['cypress/e2e/**/*.cy.js'],
    rules: {
      'no-restricted-globals': [
        'error',
        { name: 'cy', message: 'Specs should call a page class method instead of using cy directly.' },
      ],
    },
  },

  // Framework rule: only page classes import selector files.
  {
    files: ['cypress/**/*.js'],
    ignores: ['cypress/support/pages/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['**/selectors/**'], message: 'Only page classes should import selector files.' },
          ],
        },
      ],
    },
  },
]);
