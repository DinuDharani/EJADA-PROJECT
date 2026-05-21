import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { InventoryPage } from '../../pages/inventory.page';
import { CartPage } from '../../pages/cart.page';
import { CheckoutPage } from '../../pages/checkout.page';
import { CheckoutCompletePage } from '../../pages/checkout-complete.page';

const productId = 'sauce-labs-backpack';

test.describe.parallel('Sauce Demo UI tests', () => {
  test('valid login and complete checkout flow', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);
    const confirmation = new CheckoutCompletePage(page);

    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await inventory.expectLoaded();
    await inventory.addProductToCart(productId);
    await inventory.openCart();
    await cart.expectProductCount(1);
    await cart.checkout();
    await checkout.fillShippingInformation('Ejada', 'QA', '10001');
    await checkout.continue();
    await expect(page.locator('.summary_info')).toBeVisible();
    await page.locator('[data-test="finish"]').click();
    await confirmation.expectOrderComplete();
  });

  test('invalid login displays credential error', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login('invalid_user', 'wrong_password');
    await login.expectError('Epic sadface: Username and password do not match any user in this service');
  });

  test('locked out user cannot login', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login('locked_out_user', 'secret_sauce');
    await login.expectError('Epic sadface: Sorry, this user has been locked out.');
  });
});
