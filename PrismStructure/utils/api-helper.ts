import { APIRequestContext } from '@playwright/test';
import { TestData } from '../tests/test-data/test-data';

const BASE_URL = TestData.apiBaseURL;

export class ApiHelper {
  private request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async registerUser(user: { first_name: string; last_name: string; email: string; password: string; dob: string; address: string; city: string; state: string; country: string; postcode: string; phone: string }) {
    const response = await this.request.post(`${BASE_URL}/users/register`, {
      data: user,
    });
    return response;
  }

  async login(email: string, password: string) {
    const response = await this.request.post(`${BASE_URL}/users/login`, {
      data: { email, password },
    });
    return response;
  }

  async getProducts(token?: string) {
    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const response = await this.request.get(`${BASE_URL}/products`, { headers });
    return response;
  }

  async createCart(token: string) {
    const response = await this.request.post(`${BASE_URL}/carts`, {
      headers: { Authorization: `Bearer ${token}` },
      data: {},
    });
    return response;
  }

  async addItemToCart(cartId: string, productId: string, quantity: number, token: string) {
    const response = await this.request.post(`${BASE_URL}/carts/${cartId}`, {
      headers: { Authorization: `Bearer ${token}` },
      data: { product_id: productId, quantity },
    });
    return response;
  }

  async getCart(cartId: string, token: string) {
    const response = await this.request.get(`${BASE_URL}/carts/${cartId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response;
  }

  async createInvoice(token: string, cartId: string) {
    const response = await this.request.post(`${BASE_URL}/invoices`, {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        cart_id: cartId,
        billing_address: TestData.billingDetails.billing_address,
        billing_city: TestData.billingDetails.billing_city,
        billing_state: TestData.billingDetails.billing_state,
        billing_country: TestData.billingDetails.billing_country,
        billing_postcode: TestData.billingDetails.billing_postcode,
        payment_method: TestData.billingDetails.payment_method,
        payment_details: TestData.billingDetails.payment_details,
      },
    });
    return response;
  }
}
