import { Page, Locator } from '@playwright/test';
import { gotoAndWait } from '../utils/navigation';

export class RegisterPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly dobInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly countrySelect: Locator;
  readonly postcodeInput: Locator;
  readonly phoneInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly registerButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="first-name"]');
    this.lastNameInput = page.locator('[data-test="last-name"]');
    this.dobInput = page.locator('[data-test="dob"]');
    this.addressInput = page.locator('[data-test="address"]');
    this.cityInput = page.locator('[data-test="city"]');
    this.stateInput = page.locator('[data-test="state"]');
    this.countrySelect = page.locator('[data-test="country"]');
    this.postcodeInput = page.locator('[data-test="postcode"]');
    this.phoneInput = page.locator('[data-test="phone"]');
    this.emailInput = page.locator('[data-test="email"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.registerButton = page.locator('[data-test="register-submit"]');
    this.errorMessage = page.locator('.alert-danger, [data-test="register-error"]');
  }

  async navigate() {
    await gotoAndWait(this.page, '/auth/register', this.emailInput);
  }

  async registerUser(user: {
    first_name: string;
    last_name: string;
    dob: string;
    address: string;
    city: string;
    state: string;
    country: string;
    postcode: string;
    phone: string;
    email: string;
    password: string;
  }) {
    await this.firstNameInput.fill(user.first_name);
    await this.lastNameInput.fill(user.last_name);
    await this.dobInput.fill(user.dob);

    // Only fill address fields if they exist on the page
    if (await this.addressInput.isVisible({ timeout: 2000 }).catch(() => false)) {
      await this.addressInput.fill(user.address);
    }
    if (await this.cityInput.isVisible({ timeout: 1000 }).catch(() => false)) {
      await this.cityInput.fill(user.city);
    }
    if (await this.stateInput.isVisible({ timeout: 1000 }).catch(() => false)) {
      await this.stateInput.fill(user.state);
    }
    if (await this.countrySelect.isVisible({ timeout: 1000 }).catch(() => false)) {
      await this.countrySelect.selectOption(user.country);
    }
    if (await this.postcodeInput.isVisible({ timeout: 1000 }).catch(() => false)) {
      await this.postcodeInput.fill(user.postcode);
    }
    if (await this.phoneInput.isVisible({ timeout: 1000 }).catch(() => false)) {
      await this.phoneInput.fill(user.phone);
    }

    await this.emailInput.fill(user.email);
    await this.passwordInput.fill(user.password);
    await this.page.waitForTimeout(500);
    await this.registerButton.click();
    await this.page.waitForTimeout(3000);
  }
}
