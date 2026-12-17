import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import fs from 'node:fs/promises';

setup('save student authentication state', async ({ page }) => {
  const username = process.env.MOODLE_STUDENT_USERNAME ?? 'student';
  const password = process.env.MOODLE_STUDENT_PASSWORD;
  if (!password) throw new Error('MOODLE_STUDENT_PASSWORD is required');
  await page.goto('/login/index.php');
  await new LoginPage(page).login(username, password);
  await page.waitForURL(/my/);
  await fs.mkdir('.auth', { recursive: true });
  await page.context().storageState({ path: '.auth/student.json' });
});
