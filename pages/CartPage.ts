import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly cartItemNames: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly cartQuantityLabels: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.cartItemNames = page.locator('[data-test="inventory-item-name"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.cartQuantityLabels = page.locator('[data-test="item-quantity"]');
  }

  async navigate(): Promise<void> {
    await this.page.goto('/cart.html');
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async getCartItemNames(): Promise<string[]> {
    return await this.cartItemNames.allTextContents();
  }

  async removeItem(removeButtonDataTestId: string): Promise<void> {
    await this.page.locator(`[data-test="${removeButtonDataTestId}"]`).click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async expectItemInCart(itemName: string): Promise<void> {
await expect(this.page.locator('[data-test="inventory-item-name"]', { hasText: itemName })).toBeVisible();  }

  async expectItemNotInCart(itemName: string): Promise<void> {
await expect(this.page.locator('[data-test="inventory-item-name"]', { hasText: itemName })).not.toBeVisible();  }

  async expectCartIsEmpty(): Promise<void> {
    await expect(this.cartItems).toHaveCount(0);
  }

  async expectCartItemCount(count: number): Promise<void> {
    await expect(this.cartItems).toHaveCount(count);
  }
}
