import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly proceedToStep2Btn: Locator;
  readonly proceedToStep3Btn: Locator;
  readonly paymentMethodSelect: Locator;
  readonly confirmButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.proceedToStep2Btn = page.locator('[data-test="proceed-2"]');
    this.proceedToStep3Btn = page.locator('[data-test="proceed-3"]');
    this.paymentMethodSelect = page.locator('[data-test="payment-method"]');
    this.confirmButton = page.locator('[data-test="finish"]');
    this.successMessage = page.locator('.help-block, [data-test="payment-success-message"]');
  }

  async proceedToStep2() {
    await this.proceedToStep2Btn.waitFor({ state: 'visible', timeout: 10000 });
    await this.proceedToStep2Btn.click();
    await this.proceedToStep3Btn.waitFor({ state: 'visible', timeout: 10000 });
  }

  private async fillFieldIfEmpty(locator: Locator, value: string) {
    if (await locator.isVisible({ timeout: 3000 }).catch(() => false)) {
      const currentValue = await locator.inputValue().catch(() => '');
      if (!currentValue) {
        await locator.fill(value);
      }
    }
  }

  async proceedToStep3() {
    const billingCountry = this.page.locator('[data-test="country"]');
    const billingPostcode = this.page.locator('[data-test="postcode"]').or(
      this.page.getByLabel(/Postal code/i)
    );
    const billingHouseNumber = this.page.locator('[data-test="house-number"]').or(
      this.page.getByLabel(/House number/i)
    );
    const billingAddress = this.page.locator('[data-test="address"]').or(
      this.page.getByLabel(/^Street$/i)
    );
    const billingCity = this.page.locator('[data-test="city"]').or(
      this.page.getByLabel(/^City$/i)
    );
    const billingState = this.page.locator('[data-test="state"]').or(
      this.page.getByLabel(/^State$/i)
    );

    if (await billingCountry.isVisible({ timeout: 5000 }).catch(() => false)) {
      const countryValue = await billingCountry.inputValue().catch(() => '');
      if (!countryValue) {
        await billingCountry.selectOption({ label: 'India' }).catch(() =>
          billingCountry.selectOption('IN')
        );
      }
    }

    await this.fillFieldIfEmpty(billingPostcode, '400001');
    await this.fillFieldIfEmpty(billingHouseNumber, '42');

    // Site auto-fills street/city/state after postcode + house number
    await billingAddress.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    await this.page.waitForTimeout(2000);

    await this.fillFieldIfEmpty(billingAddress, '123 Test Street');
    await this.fillFieldIfEmpty(billingCity, 'Mumbai');
    await this.fillFieldIfEmpty(billingState, 'Maharashtra');

    await expect(this.proceedToStep3Btn).toBeEnabled({ timeout: 15000 });
    await this.proceedToStep3Btn.click();
    await this.paymentMethodSelect.waitFor({ state: 'visible', timeout: 15000 });
  }

  async selectPaymentMethod(method: string) {
    await this.paymentMethodSelect.waitFor({ state: 'visible', timeout: 15000 });
    await this.paymentMethodSelect.selectOption(method);
  }

  async confirmOrder() {
    await this.confirmButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.confirmButton.click();
    await this.page.waitForTimeout(1000);
    if (await this.confirmButton.isVisible().catch(() => false)) {
      await this.confirmButton.click();
    }
  }
}
