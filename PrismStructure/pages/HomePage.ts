import { Page, Locator } from '@playwright/test';
import { gotoAndWait } from '../utils/navigation';

export class HomePage {
  readonly page: Page;
  readonly productCards: Locator;
  readonly signInLink: Locator;
  readonly cartIcon: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCards = page.locator('[data-test="product-name"]');
    this.signInLink = page.locator('[data-test="nav-sign-in"]');
    this.cartIcon = page.locator('[data-test="nav-cart"]');
    this.searchInput = page.locator('[data-test="search-query"]');
  }

  async navigate() {
    await gotoAndWait(this.page, '/', this.productCards.first());
  }

  async clickFirstProduct() {
    await this.productCards.first().waitFor({ state: 'visible', timeout: 30000 });
    await this.productCards.first().click();
  }

  async clickSignIn() {
    await this.signInLink.click();
  }

  async goToCart() {
    if (await this.cartIcon.isVisible({ timeout: 5000 }).catch(() => false)) {
      await this.cartIcon.click();
      return;
    }

    await gotoAndWait(
      this.page,
      '/checkout',
      this.page.locator('[data-test="proceed-1"], .product-title, [data-test="product-quantity"]').first()
    );
  }
}
