import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly cartTotal: Locator;
  readonly proceedToCheckoutBtn: Locator;
  readonly quantityInputs: Locator;
  readonly deleteButtons: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.product-title');
    this.cartTotal = page.locator('[data-test="cart-total"]');
    this.proceedToCheckoutBtn = page.locator('[data-test="proceed-1"]');
    this.quantityInputs = page.locator('[data-test="product-quantity"]');
    this.deleteButtons = page.locator('.btn-danger');
    this.emptyCartMessage = page.locator('text=Your cart is empty');
  }

  async navigate() {
    await this.page.goto('/checkout');
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutBtn.click();
  }

  async updateQuantity(index: number, quantity: number) {
    await this.quantityInputs.nth(index).fill(quantity.toString());
    await this.quantityInputs.nth(index).press('Tab');
  }

  async removeItem(index: number) {
    await this.deleteButtons.nth(index).click();
  }
}
