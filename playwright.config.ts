import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

const baseURL = process.env.MOODLE_BASE_URL ?? 'https://sandbox.moodledemo.net';
const workers = Number(process.env.WORKERS ?? 2);

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? workers : undefined,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  reporter: process.env.CI
    ? [['html', { outputFolder: 'playwright-report', open: 'never' }], ['allure-playwright'], ['blob']]
    : [['list'], ['html', { open: 'never' }], ['allure-playwright']],
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  projects: [
    { name: 'provision', testMatch: /provision\.setup\.ts/ },
    { name: 'auth-setup', testMatch: /auth\.setup\.ts/, dependencies: ['provision'] },
    { name: 'chromium', use: { ...devices['Desktop Chrome'] }, dependencies: ['auth-setup'], testIgnore: [/.*\.api\.spec\.ts/, /.*\.ai\.spec\.ts/, /.*setup\.ts/] },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] }, dependencies: ['auth-setup'], testIgnore: [/.*\.api\.spec\.ts/, /.*\.ai\.spec\.ts/, /.*setup\.ts/] },
    { name: 'webkit', use: { ...devices['Desktop Safari'] }, dependencies: ['auth-setup'], testIgnore: [/.*\.api\.spec\.ts/, /.*\.ai\.spec\.ts/, /.*setup\.ts/] },
    { name: 'api', testMatch: /.*\.api\.spec\.ts/ },
    { name: 'ai', testMatch: /.*\.ai\.spec\.ts/ }
  ]
});
