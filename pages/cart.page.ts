import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async goto() {
    await this.page.goto('/cart.html');
  }

  async assertCartLoaded() {
    await expect(this.page).toHaveURL(/cart\.html/);
  }

  async assertItemCount(count: number) {
    await expect(this.cartItems).toHaveCount(count);
  }

  async assertItemPresent(itemName: string) {
    await expect(this.page.locator('.cart_item', { hasText: itemName })).toBeVisible();
  }

  async assertCartEmpty() {
    await expect(this.cartItems).toHaveCount(0);
  }

  async removeItem(itemName: string) {
    const item = this.page.locator('.cart_item', { hasText: itemName });
    await item.locator('button[data-test^="remove"]').click();
  }

  async removeFirstItem() {
    await this.cartItems.first().locator('button[data-test^="remove"]').click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}
