import { test } from '@playwright/test';

test('provisioning prerequisite check', async () => {
  // Moodle web services and REST protocol must be enabled by an administrator.
  // Create an external service and generate tokens before running the API suite.
  // Keep this setup idempotent: check whether each setting/service exists before creating it.
  if (!process.env.MOODLE_ADMIN_TOKEN) {
    throw new Error('Provision Moodle web services and set MOODLE_ADMIN_TOKEN in .env.');
  }
});
