

import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import products from '../testdata/products.json';

test.describe('Remove from Cart Feature', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    await inventoryPage.navigate();
  });

  test.describe('Remove Single Item', () => {
    test('TC-R01: Add one item → check cart → remove → verify cart is empty', async () => {
      const product = products[0];

      await inventoryPage.addItemToCart(product.addButtonId);
      await inventoryPage.expectCartBadgeCount(1);

      await inventoryPage.goToCart();
      await cartPage.expectItemInCart(product.name);
      await cartPage.expectCartItemCount(1);

      await cartPage.removeItem(product.removeButtonId);

      await cartPage.expectCartIsEmpty();
    });

    test('TC-R02: Remove item from inventory page directly', async ({ page }) => {
      const product = products[0];

      await inventoryPage.addItemToCart(product.addButtonId);
      await inventoryPage.expectCartBadgeCount(1);

      await inventoryPage.removeItemFromCart(product.removeButtonId);

      await inventoryPage.expectCartBadgeCount(0);
      await expect(inventoryPage.cartBadge).not.toBeVisible();
    });

    test('TC-R03: After removing item, Add button reappears on inventory page', async ({ page }) => {
      const product = products[0];

      await inventoryPage.addItemToCart(product.addButtonId);
      await inventoryPage.removeItemFromCart(product.removeButtonId);

      await expect(page.locator(`[data-test="${product.addButtonId}"]`)).toBeVisible();
    });
  });

  test.describe('Remove Multiple Items One by One', () => {
    test('TC-R04: Add 2 items → remove one → verify cart has 1 item', async () => {
      const [item1, item2] = products;

      await inventoryPage.addItemToCart(item1.addButtonId);
      await inventoryPage.addItemToCart(item2.addButtonId);
      await inventoryPage.expectCartBadgeCount(2);

      await inventoryPage.goToCart();
      await cartPage.expectCartItemCount(2);

      await cartPage.removeItem(item1.removeButtonId);

      await cartPage.expectCartItemCount(1);
      await cartPage.expectItemInCart(item2.name);
      await cartPage.expectItemNotInCart(item1.name);
    });

    test('TC-R05: Add 2 items → remove second → verify cart has 1 item', async () => {
      const [item1, item2] = products;

      await inventoryPage.addItemToCart(item1.addButtonId);
      await inventoryPage.addItemToCart(item2.addButtonId);
      await inventoryPage.expectCartBadgeCount(2);

      await inventoryPage.goToCart();

      await cartPage.removeItem(item2.removeButtonId);

      await cartPage.expectCartItemCount(1);
      await cartPage.expectItemInCart(item1.name);
      await cartPage.expectItemNotInCart(item2.name);
    });

    test('TC-R06: Add 3 items → remove first → remove second → verify cart has 1', async () => {
      for (const product of products) {
        await inventoryPage.addItemToCart(product.addButtonId);
      }
      await inventoryPage.expectCartBadgeCount(3);

      await inventoryPage.goToCart();
      await cartPage.expectCartItemCount(3);

      await cartPage.removeItem(products[0].removeButtonId);
      await cartPage.expectCartItemCount(2);

      await cartPage.removeItem(products[1].removeButtonId);
      await cartPage.expectCartItemCount(1);

      await cartPage.expectItemInCart(products[2].name);
      await cartPage.expectItemNotInCart(products[0].name);
      await cartPage.expectItemNotInCart(products[1].name);
    });

    test('TC-R07: Add 3 items → remove all one by one → verify cart is empty', async () => {
      for (const product of products) {
        await inventoryPage.addItemToCart(product.addButtonId);
      }
      await inventoryPage.expectCartBadgeCount(3);

      await inventoryPage.goToCart();

      for (const product of products) {
        await cartPage.removeItem(product.removeButtonId);
      }

      await cartPage.expectCartIsEmpty();
    });
  });
});
