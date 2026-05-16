import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import products from '../testdata/products.json';

const CUSTOMER = {
  firstName: 'John',
  lastName:  'Doe',
  postalCode: '12345',
};

test.describe('Checkout Feature', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    await inventoryPage.navigate();
  });

  test.describe('Checkout Single Item', () => {
    test('TC-CH01: Full checkout flow with one item', async () => {
      await inventoryPage.addItemToCart(products[0].addButtonId);
      await inventoryPage.goToCart();
      await cartPage.expectItemInCart(products[0].name);
      await cartPage.expectCartItemCount(1);
      await cartPage.proceedToCheckout();
      await checkoutPage.expectOnCheckoutStepOne();
      await checkoutPage.fillShippingInfo(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);
      await checkoutPage.clickContinue();
      await checkoutPage.expectOnCheckoutStepTwo();
      const itemCount = await checkoutPage.getCheckoutItemCount();
      expect(itemCount).toBe(1);
      await checkoutPage.clickFinish();
      await checkoutPage.expectOrderComplete();
    });

    test('TC-CH02: Checkout fails when shipping info is missing', async () => {
      await inventoryPage.addItemToCart(products[0].addButtonId);
      await inventoryPage.goToCart();
      await cartPage.proceedToCheckout();
      await checkoutPage.clickContinue();
      await checkoutPage.expectCheckoutError();
    });

    test('TC-CH03: Checkout step 2 shows correct item name', async ({ page }) => {
      const product = products[0];
      await inventoryPage.addItemToCart(product.addButtonId);
      await inventoryPage.goToCart();
      await cartPage.proceedToCheckout();
      await checkoutPage.fillShippingInfo(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);
      await checkoutPage.clickContinue();
      await expect(page.locator('[data-test="inventory-item-name"]', { hasText: product.name })).toBeVisible();
    });
  });

  test.describe('Checkout Multiple Items', () => {
    test('TC-CH04: Full checkout flow with multiple items', async ({ page }) => {
      for (const product of products) {
        await inventoryPage.addItemToCart(product.addButtonId);
      }
      await inventoryPage.expectCartBadgeCount(products.length);
      await inventoryPage.goToCart();
      await cartPage.expectCartItemCount(products.length);
      await cartPage.proceedToCheckout();
      await checkoutPage.fillShippingInfo(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);
      await checkoutPage.clickContinue();
      await checkoutPage.expectOnCheckoutStepTwo();

      for (const product of products) {
        await expect(page.locator('[data-test="inventory-item-name"]', { hasText: product.name })).toBeVisible();
      }

      await checkoutPage.clickFinish();
      await checkoutPage.expectOrderComplete();
    });

    test('TC-CH05: Summary total is displayed on step 2', async ({ page }) => {
      await inventoryPage.addItemToCart(products[0].addButtonId);
      await inventoryPage.addItemToCart(products[1].addButtonId);
      await inventoryPage.goToCart();
      await cartPage.proceedToCheckout();
      await checkoutPage.fillShippingInfo(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);
      await checkoutPage.clickContinue();
      await expect(page.locator('[data-test="total-label"]')).toBeVisible();
    });

    test('TC-CH06: Cancel checkout returns to inventory', async ({ page }) => {
      await inventoryPage.addItemToCart(products[0].addButtonId);
      await inventoryPage.goToCart();
      await cartPage.proceedToCheckout();
      await checkoutPage.clickCancel();
      await expect(page).toHaveURL(/cart/);
    });

    test('TC-CH07: Checkout 2 items and verify order complete message', async ({ page }) => {
      await inventoryPage.addItemToCart(products[0].addButtonId);
      await inventoryPage.addItemToCart(products[1].addButtonId);
      await inventoryPage.goToCart();
      await cartPage.proceedToCheckout();
      await checkoutPage.completePurchase(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);
      await checkoutPage.expectOrderComplete();
      await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();
    });
  });
});