import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;
  readonly summaryTotal: Locator;
  readonly completionHeader: Locator;
  readonly cartItems: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.summaryTotal = page.locator('[data-test="total-label"]');
    this.completionHeader = page.locator('[data-test="complete-header"]');
    this.cartItems = page.locator('.cart_item');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async fillShippingInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async clickContinue(): Promise<void> {
    await this.continueButton.click();
  }

  async clickFinish(): Promise<void> {
    await this.finishButton.click();
  }

  async clickCancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async completePurchase(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fillShippingInfo(firstName, lastName, postalCode);
    await this.clickContinue();
    await this.clickFinish();
  }

  async getSummaryTotal(): Promise<string> {
    return await this.summaryTotal.textContent() || '';
  }

  async getCheckoutItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async expectOrderComplete(): Promise<void> {
    await expect(this.completionHeader).toBeVisible();
    await expect(this.completionHeader).toHaveText('Thank you for your order!');
  }

  async expectOnCheckoutStepOne(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-step-one/);
  }

  async expectOnCheckoutStepTwo(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-step-two/);
  }

  async expectCheckoutError(): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
  }
}
