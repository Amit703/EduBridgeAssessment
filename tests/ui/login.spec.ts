import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';

test.describe('Moodle login @smoke', () => {
  test('student can log in', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(
      process.env.MOODLE_STUDENT_USERNAME ?? 'student',
      process.env.MOODLE_STUDENT_PASSWORD ?? ''
    );
    await expect(page).toHaveURL(/my/);
    await expect(page.getByRole('link', { name: /dashboard|my courses/i }).first()).toBeVisible();
  });

  test('invalid password is rejected @negative', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(process.env.MOODLE_STUDENT_USERNAME ?? 'student', 'WrongPassword!');
    await expect(page.getByRole('alert')).toBeVisible();
  });
});
