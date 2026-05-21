import { expect, Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly inventoryTitle: Locator;
  readonly cartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryTitle = page.locator('.title');
    this.cartButton = page.locator('.shopping_cart_link');
  }

  async expectLoaded() {
    await expect(this.inventoryTitle).toHaveText('Products');
  }

  async addProductToCart(productId: string) {
    await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
  }

  async openCart() {
    await this.cartButton.click();
  }
}
