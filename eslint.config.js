const playwright = require('eslint-plugin-playwright');
module.exports = [
  {
    files: ['**/*.ts'],
    plugins: { playwright },
    rules: {
      'no-debugger': 'error',
      'no-duplicate-imports': 'error',
      'playwright/no-wait-for-timeout': 'error',
      'playwright/no-element-handle': 'error'
    }
  }
];
