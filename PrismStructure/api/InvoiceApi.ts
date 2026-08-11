import { APIRequestContext } from '@playwright/test';
import { TestData } from '../tests/test-data/test-data';

const BASE_URL = TestData.apiBaseURL;

export class InvoiceApi {
  private request: APIRequestContext;
  private token: string;

  constructor(request: APIRequestContext, token: string) {
    this.request = request;
    this.token = token;
  }

  private get headers() {
    return { Authorization: `Bearer ${this.token}` };
  }

  async createInvoice(cartId: string) {
    return await this.request.post(`${BASE_URL}/invoices`, {
      headers: this.headers,
      data: {
        ...TestData.billingDetails,
        cart_id: cartId,
      },
    });
  }

  async getInvoices() {
    return await this.request.get(`${BASE_URL}/invoices`, {
      headers: this.headers,
    });
  }

  async getInvoiceById(invoiceId: string) {
    return await this.request.get(`${BASE_URL}/invoices/${invoiceId}`, {
      headers: this.headers,
    });
  }
}
