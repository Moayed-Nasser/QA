import { test as setup } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config({ path: './config/.env' });

const authFile = 'playwright/.auth/user.json';


setup('authenticate', async ({ page }) => {
  const baseURL = process.env.BASE_URL || 'https://www.saucedemo.com/';
  const username = process.env.USERNAME_STANDARD || 'standard_user';
  const password = process.env.PASSWORD || 'secret_sauce';

  await page.goto(baseURL);

  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();

  await page.waitForURL(/inventory/);

  await page.context().storageState({ path: authFile });

  console.log(`✅ Auth state saved to: ${authFile}`);
});
