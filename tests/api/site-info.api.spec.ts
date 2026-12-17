import { test, expect } from '@playwright/test';

test('Moodle site info endpoint returns site metadata @api', async ({ request }) => {
  const baseUrl = process.env.MOODLE_BASE_URL ?? 'https://sandbox.moodledemo.net';
  const token = process.env.MOODLE_ADMIN_TOKEN;
  test.skip(!token, 'Set MOODLE_ADMIN_TOKEN after enabling Moodle web services.');
  const response = await request.get(`${baseUrl}/webservice/rest/server.php`, {
    params: {
      wstoken: token!,
      wsfunction: 'core_webservice_get_site_info',
      moodlewsrestformat: 'json'
    }
  });
  expect(response.status()).toBe(200);
  const body: unknown = await response.json();
  expect(body).toHaveProperty('sitename');
  expect(body).not.toHaveProperty('exception');
});
