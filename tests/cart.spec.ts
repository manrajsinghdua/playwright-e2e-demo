import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { Users } from '../utils/test-data';

test.describe('Cart', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(Users.standard.username, Users.standard.password);
    inventoryPage = new InventoryPage(page);
    await inventoryPage.assertInventoryLoaded();
    cartPage = new CartPage(page);
  });

  test('displays added items in cart', async () => {
    await inventoryPage.addItemByIndex(0);
    await inventoryPage.addItemByIndex(1);
    await inventoryPage.goToCart();
    await cartPage.assertCartLoaded();
    await cartPage.assertItemCount(2);
  });

  test('remove item from cart', async () => {
    await inventoryPage.addItemByIndex(0);
    await inventoryPage.addItemByIndex(1);
    await inventoryPage.goToCart();
    await cartPage.assertItemCount(2);
    await cartPage.removeFirstItem();
    await cartPage.assertItemCount(1);
  });

  test('continue shopping returns to inventory', async ({ page }) => {
    await inventoryPage.goToCart();
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('empty cart shows no items', async () => {
    await inventoryPage.goToCart();
    await cartPage.assertCartLoaded();
    await cartPage.assertCartEmpty();
  });
});
