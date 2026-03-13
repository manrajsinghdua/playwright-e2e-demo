import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { Users, SortOptions } from '../utils/test-data';

test.describe('Inventory', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(Users.standard.username, Users.standard.password);
    inventoryPage = new InventoryPage(page);
    await inventoryPage.assertInventoryLoaded();
  });

  test('displays 6 inventory items', async () => {
    await inventoryPage.assertItemCount(6);
  });

  test('add single item updates cart badge', async () => {
    await inventoryPage.addFirstItem();
    await inventoryPage.assertCartBadge('1');
  });

  test('add multiple items updates cart badge count', async () => {
    await inventoryPage.addItemByIndex(0);
    await inventoryPage.addItemByIndex(1);
    await inventoryPage.addItemByIndex(2);
    await inventoryPage.assertCartBadge('3');
  });

  test('remove item decrements cart badge', async () => {
    await inventoryPage.addItemByIndex(0);
    await inventoryPage.addItemByIndex(1);
    await inventoryPage.assertCartBadge('2');
    const firstItemName = (await inventoryPage.getItemNames())[0];
    await inventoryPage.removeItemFromCart(firstItemName);
    await inventoryPage.assertCartBadge('1');
  });

  test('sort price low to high', async () => {
    await inventoryPage.sortBy(SortOptions.priceLowHigh);
    const prices = await inventoryPage.getItemPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('sort price high to low', async () => {
    await inventoryPage.sortBy(SortOptions.priceHighLow);
    const prices = await inventoryPage.getItemPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  });

  test('sort name A to Z', async () => {
    await inventoryPage.sortBy(SortOptions.nameAZ);
    const names = await inventoryPage.getItemNames();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  });

  test('sort name Z to A', async () => {
    await inventoryPage.sortBy(SortOptions.nameZA);
    const names = await inventoryPage.getItemNames();
    const sorted = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(sorted);
  });
});
