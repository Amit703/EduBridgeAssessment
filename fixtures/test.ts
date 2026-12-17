import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { MoodleClient } from '../api/moodle-client';

type Fixtures = {
  loginPage: LoginPage;
  moodleApi: MoodleClient;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  moodleApi: async ({ request }, use) => {
    const baseUrl = process.env.MOODLE_BASE_URL ?? 'https://sandbox.moodledemo.net';
    const token = process.env.MOODLE_ADMIN_TOKEN;
    if (!token) throw new Error('MOODLE_ADMIN_TOKEN is missing. Configure provisioning first.');
    await use(new MoodleClient(request, baseUrl, token));
  }
});

export { expect };
