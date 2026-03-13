import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { Users, CheckoutInfo, ErrorMessages } from '../utils/test-data';

test.describe('Checkout E2E', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(Users.standard.username, Users.standard.password);
    await inventoryPage.assertInventoryLoaded();
  });

  test('full purchase flow completes successfully', async () => {
    // Add multiple items
    await inventoryPage.addItemByIndex(0);
    await inventoryPage.addItemByIndex(1);
    await inventoryPage.addItemByIndex(2);
    await inventoryPage.assertCartBadge('3');

    // Go to cart
    await inventoryPage.goToCart();
    await cartPage.assertCartLoaded();
    await cartPage.assertItemCount(3);

    // Proceed to checkout step 1
    await cartPage.proceedToCheckout();
    await checkoutPage.assertStep1Loaded();

    // Fill checkout info
    await checkoutPage.fillCheckoutInfo(
      CheckoutInfo.firstName,
      CheckoutInfo.lastName,
      CheckoutInfo.postalCode
    );
    await checkoutPage.continue();

    // Verify step 2 summary
    await checkoutPage.assertStep2Loaded();
    await checkoutPage.assertSummaryItemCount(3);

    // Complete purchase
    await checkoutPage.finish();
    await checkoutPage.assertOrderComplete();
  });

  test('incomplete checkout info shows validation error', async () => {
    await inventoryPage.addFirstItem();
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.assertStep1Loaded();

    // Submit without filling any fields
    await checkoutPage.continue();
    await checkoutPage.assertErrorMessage(ErrorMessages.firstNameRequired);
  });

  test('cancel checkout returns to cart', async ({ page }) => {
    await inventoryPage.addFirstItem();
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.assertStep1Loaded();
    await checkoutPage.cancel();
    await expect(page).toHaveURL(/cart\.html/);
  });

  test('single item purchase completes successfully', async () => {
    await inventoryPage.addFirstItem();
    await inventoryPage.assertCartBadge('1');

    await inventoryPage.goToCart();
    await cartPage.assertCartLoaded();
    await cartPage.assertItemCount(1);

    await cartPage.proceedToCheckout();
    await checkoutPage.assertStep1Loaded();

    await checkoutPage.fillCheckoutInfo(
      CheckoutInfo.firstName,
      CheckoutInfo.lastName,
      CheckoutInfo.postalCode
    );
    await checkoutPage.continue();
    await checkoutPage.assertStep2Loaded();
    await checkoutPage.assertSummaryItemCount(1);

    await checkoutPage.finish();
    await checkoutPage.assertOrderComplete();
  });
});
