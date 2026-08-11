import { Page, Locator } from '@playwright/test';

export class InvoicePage {
  readonly page: Page;
  readonly invoiceList: Locator;
  readonly invoiceDetails: Locator;
  readonly invoiceNumber: Locator;
  readonly invoiceTotal: Locator;
  readonly myInvoicesLink: Locator;

  constructor(page: Page) {
    this.page = page;
    // Try multiple possible locators for invoice list items
    this.invoiceList = page.locator('[data-test="invoice"], table tbody tr a, .invoice-list a, table tbody tr');
    this.invoiceDetails = page.locator('.invoice-details');
    this.invoiceNumber = page.locator('[data-test="invoice-number"]');
    this.invoiceTotal = page.locator('[data-test="invoice-total"]');
    this.myInvoicesLink = page.locator('[data-test="nav-my-invoices"]');
  }

  async navigateToMyInvoices() {
    await this.myInvoicesLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async clickLatestInvoice() {
    await this.invoiceList.first().click();
  }
}
