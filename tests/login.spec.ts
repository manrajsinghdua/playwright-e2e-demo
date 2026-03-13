import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { Users, ErrorMessages } from '../utils/test-data';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('valid login redirects to inventory', async ({ page }) => {
    await loginPage.login(Users.standard.username, Users.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.assertInventoryLoaded();
  });

  test('invalid credentials shows error', async () => {
    await loginPage.login('wrong_user', 'wrong_pass');
    await loginPage.assertErrorMessage(ErrorMessages.invalidCredentials);
  });

  test('locked user shows locked error', async () => {
    await loginPage.login(Users.locked.username, Users.locked.password);
    await loginPage.assertErrorMessage(ErrorMessages.lockedOut);
  });

  test('empty username shows required error', async () => {
    await loginPage.login('', Users.standard.password);
    await loginPage.assertErrorMessage(ErrorMessages.usernameRequired);
  });

  test('empty password shows required error', async () => {
    await loginPage.login(Users.standard.username, '');
    await loginPage.assertErrorMessage(ErrorMessages.passwordRequired);
  });

  test('dismiss error closes the error message', async () => {
    await loginPage.login('bad', 'bad');
    await loginPage.assertErrorMessage(ErrorMessages.invalidCredentials);
    await loginPage.dismissError();
    await loginPage.assertErrorDismissed();
  });

  test('logout returns to login page', async ({ page }) => {
    await loginPage.login(Users.standard.username, Users.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.logout();
    await expect(page).toHaveURL('/');
    await expect(loginPage.loginButton).toBeVisible();
  });
});
