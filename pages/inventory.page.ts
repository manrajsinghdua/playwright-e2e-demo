import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly inventoryItems: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItems = page.locator('.inventory_item');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }

  async assertInventoryLoaded() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.inventoryItems.first()).toBeVisible();
  }

  async assertItemCount(count: number) {
    await expect(this.inventoryItems).toHaveCount(count);
  }

  async addItemToCart(itemName: string) {
    const item = this.page.locator('.inventory_item', { hasText: itemName });
    await item.locator('button[data-test^="add-to-cart"]').click();
  }

  async removeItemFromCart(itemName: string) {
    const item = this.page.locator('.inventory_item', { hasText: itemName });
    await item.locator('button[data-test^="remove"]').click();
  }

  async addFirstItem() {
    await this.inventoryItems.first().locator('button[data-test^="add-to-cart"]').click();
  }

  async addItemByIndex(index: number) {
    await this.inventoryItems.nth(index).locator('button[data-test^="add-to-cart"]').click();
  }

  async assertCartBadge(count: string) {
    await expect(this.cartBadge).toHaveText(count);
  }

  async assertCartBadgeNotVisible() {
    await expect(this.cartBadge).not.toBeVisible();
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  async getItemPrices(): Promise<number[]> {
    const priceElements = this.page.locator('.inventory_item_price');
    const prices = await priceElements.allTextContents();
    return prices.map(p => parseFloat(p.replace('$', '')));
  }

  async getItemNames(): Promise<string[]> {
    const nameElements = this.page.locator('.inventory_item_name');
    return nameElements.allTextContents();
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}
