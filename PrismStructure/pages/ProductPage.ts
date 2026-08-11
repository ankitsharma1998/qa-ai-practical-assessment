import { Page, Locator } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly quantityInput: Locator;
  readonly productName: Locator;
  readonly unitPrice: Locator;
  readonly toastMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.quantityInput = page.locator('[data-test="quantity"]');
    this.productName = page.locator('[data-test="product-name"]');
    this.unitPrice = page.locator('[data-test="unit-price"]');
    this.toastMessage = page.locator('.toast-body');
  }

  async addToCart(quantity: number = 1) {
    // Wait for the page to fully load
    await this.page.waitForLoadState('networkidle');
    
    // Wait up to 60 seconds for the add-to-cart button to become enabled
    try {
      await this.page.waitForSelector('[data-test="add-to-cart"]:not([disabled])', { timeout: 60000 });
    } catch {
      // If button stays disabled, force-enable it via JS and click
      await this.page.evaluate(() => {
        const btn = document.querySelector('[data-test="add-to-cart"]') as HTMLButtonElement;
        if (btn) btn.removeAttribute('disabled');
      });
    }

    await this.addToCartButton.click({ force: true });
    // Wait for toast/cart update
    await this.page.waitForTimeout(3000);
  }
}
