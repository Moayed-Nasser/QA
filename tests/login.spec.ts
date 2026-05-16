

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import * as dotenv from 'dotenv';
import users from '../testdata/users.json';

dotenv.config({ path: './config/.env' });

test.describe('Login Feature — Parameterized (from JSON)', () => {
  for (const user of users) {
    test(`${user.description}: username="${user.username}"`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.navigate();
      await loginPage.login(user.username, user.password);

      if (user.expectSuccess) {
        await loginPage.expectLoginSuccess();
      } else {
        await loginPage.expectErrorVisible();
      }
    });
  }
});

test.describe('Login Feature — Standard Scenarios', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('TC-L01: Successful login with valid credentials', async ({ page }) => {
    const username = process.env.USERNAME_STANDARD!;
    const password = process.env.PASSWORD!;

    await loginPage.login(username, password);
    await loginPage.expectLoginSuccess();
    await expect(page.getByText('Swag Labs')).toBeVisible();
  });

  test('TC-L02: Login fails with locked-out user', async () => {
    const username = process.env.USERNAME_LOCKED!;
    const password = process.env.PASSWORD!;

    await loginPage.login(username, password);
    await loginPage.expectLoginError('Sorry, this user has been locked out');
  });

  test('TC-L03: Login fails with wrong password', async () => {
    const username = process.env.USERNAME_STANDARD!;
    const password = process.env.PASSWORD_INVALID!;

    await loginPage.login(username, password);
    await loginPage.expectLoginError('Username and password do not match');
  });

  test('TC-L04: Login fails with empty username', async () => {
    await loginPage.login('', process.env.PASSWORD!);
    await loginPage.expectLoginError('Username is required');
  });

  test('TC-L05: Login fails with empty password', async () => {
    await loginPage.login(process.env.USERNAME_STANDARD!, '');
    await loginPage.expectLoginError('Password is required');
  });

  test('TC-L06: Login fails with both fields empty', async () => {
    await loginPage.login('', '');
    await loginPage.expectLoginError('Username is required');
  });
});
