

import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';

const SORT_OPTIONS = [
  { label: 'Name (A to Z)',   value: 'az',   type: 'name'  as const },
  { label: 'Name (Z to A)',   value: 'za',   type: 'name'  as const },
  { label: 'Price (Low to High)', value: 'lohi', type: 'price' as const },
  { label: 'Price (High to Low)', value: 'hilo', type: 'price' as const },
];

test.describe('Sort Feature', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = new InventoryPage(page);
    await inventoryPage.navigate();
    await inventoryPage.expectInventoryVisible();
  });

  test('TC-S01: Sort products A to Z — names in ascending alphabetical order', async () => {
    await inventoryPage.selectSortOption('az');

    const names = await inventoryPage.getAllItemNames();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));

    expect(names).toEqual(sorted);
  });

  test('TC-S02: Sort products Z to A — names in descending alphabetical order', async () => {
    await inventoryPage.selectSortOption('za');

    const names = await inventoryPage.getAllItemNames();
    const sorted = [...names].sort((a, b) => b.localeCompare(a));

    expect(names).toEqual(sorted);
  });

  test('TC-S03: Sort by Price Low to High — prices in ascending order', async () => {
    await inventoryPage.selectSortOption('lohi');

    const prices = await inventoryPage.getAllItemPrices();
    const sorted = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sorted);
  });

  test('TC-S04: Sort by Price High to Low — prices in descending order', async () => {
    await inventoryPage.selectSortOption('hilo');

    const prices = await inventoryPage.getAllItemPrices();
    const sorted = [...prices].sort((a, b) => b - a);

    expect(prices).toEqual(sorted);
  });

  test.describe('Parameterized — All sort options apply without error', () => {
    for (const option of SORT_OPTIONS) {
      test(`TC-SP: Select sort option "${option.label}"`, async ({ page }) => {
        await inventoryPage.selectSortOption(option.value);

        await expect(inventoryPage.sortDropdown).toHaveValue(option.value);

        const count = await inventoryPage.inventoryItems.count();
        expect(count).toBeGreaterThan(0);

        if (option.type === 'name') {
          const names = await inventoryPage.getAllItemNames();
          const sorted = [...names].sort((a, b) =>
            option.value === 'az' ? a.localeCompare(b) : b.localeCompare(a)
          );
          expect(names).toEqual(sorted);
        } else {
          const prices = await inventoryPage.getAllItemPrices();
          const sorted = [...prices].sort((a, b) =>
            option.value === 'lohi' ? a - b : b - a
          );
          expect(prices).toEqual(sorted);
        }
      });
    }
  });

  test('TC-S05: Sort is preserved after adding an item to cart', async () => {
    await inventoryPage.selectSortOption('az');

    const firstProduct = await inventoryPage.itemNames.first().textContent();
    await inventoryPage.page.locator('.btn_inventory').first().click();

    await expect(inventoryPage.sortDropdown).toHaveValue('az');
    const names = await inventoryPage.getAllItemNames();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  });
});
