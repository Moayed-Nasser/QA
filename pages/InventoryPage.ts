import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly inventoryContainer: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sortDropdown: Locator;
  readonly inventoryItems: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryContainer = page.locator('[data-test="inventory-container"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.inventoryItems = page.locator('.inventory_item');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
  }

  async navigate(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  async addItemToCart(itemDataTestId: string): Promise<void> {
    await this.page.locator(`[data-test="${itemDataTestId}"]`).click();
  }

  async removeItemFromCart(itemDataTestId: string): Promise<void> {
    await this.page.locator(`[data-test="${itemDataTestId}"]`).click();
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async selectSortOption(option: string): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async getCartBadgeCount(): Promise<number> {
    const badgeText = await this.cartBadge.textContent();
    return parseInt(badgeText || '0', 10);
  }

  async isCartBadgeVisible(): Promise<boolean> {
    return await this.cartBadge.isVisible();
  }

  async getAllItemNames(): Promise<string[]> {
    return await this.itemNames.allTextContents();
  }

  async getAllItemPrices(): Promise<number[]> {
    const texts = await this.itemPrices.allTextContents();
    return texts.map(t => parseFloat(t.replace('$', '')));
  }

  async expectInventoryVisible(): Promise<void> {
    await expect(this.inventoryContainer).toBeVisible();
  }

  async expectCartBadgeCount(count: number): Promise<void> {
    if (count === 0) {
      await expect(this.cartBadge).not.toBeVisible();
    } else {
      await expect(this.cartBadge).toHaveText(String(count));
    }
  }
}
