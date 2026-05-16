

import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import products from '../testdata/products.json';

test.describe('Add to Cart Feature', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    await inventoryPage.navigate();
    await inventoryPage.expectInventoryVisible();
  });

  test.describe('Single Item', () => {
    test('TC-C01: Add a single item to cart — badge shows 1', async () => {
      const product = products[0]; 

      await inventoryPage.addItemToCart(product.addButtonId);

      await inventoryPage.expectCartBadgeCount(1);
    });

    test('TC-C02: Add a single item and verify it appears in cart', async ({ page }) => {
      const product = products[0]; 

      await inventoryPage.addItemToCart(product.addButtonId);
      await inventoryPage.goToCart();

      await cartPage.expectItemInCart(product.name);
      await cartPage.expectCartItemCount(1);
    });

    test('TC-C03: Add button changes to Remove after adding item', async ({ page }) => {
      const product = products[0];

      await inventoryPage.addItemToCart(product.addButtonId);

      await expect(page.locator(`[data-test="${product.removeButtonId}"]`)).toBeVisible();
    });
  });

  test.describe('Multiple Items', () => {
    test('TC-C04: Add two items — badge shows 2', async () => {
      await inventoryPage.addItemToCart(products[0].addButtonId);
      await inventoryPage.addItemToCart(products[1].addButtonId);

      await inventoryPage.expectCartBadgeCount(2);
    });

    test('TC-C05: Add three items — badge shows 3', async () => {
      for (const product of products) {
        await inventoryPage.addItemToCart(product.addButtonId);
      }

      await inventoryPage.expectCartBadgeCount(3);
    });

    test('TC-C06: Add multiple items and verify all appear in cart', async () => {
      for (const product of products) {
        await inventoryPage.addItemToCart(product.addButtonId);
      }

      await inventoryPage.goToCart();

      await cartPage.expectCartItemCount(products.length);
      for (const product of products) {
        await cartPage.expectItemInCart(product.name);
      }
    });

    test('TC-C07: Cart persists items after navigating away and back', async ({ page }) => {
      await inventoryPage.addItemToCart(products[0].addButtonId);
      await inventoryPage.addItemToCart(products[1].addButtonId);

      await inventoryPage.goToCart();
      await cartPage.continueShopping();

      await inventoryPage.expectCartBadgeCount(2);
    });
  });

  test.describe('Parameterized — Add each product', () => {
    for (const product of products) {
      test(`TC-CP: Add "${product.name}" to cart`, async () => {
        await inventoryPage.addItemToCart(product.addButtonId);
        await inventoryPage.expectCartBadgeCount(1);
        await inventoryPage.goToCart();
        await cartPage.expectItemInCart(product.name);
      });
    }
  });
});
