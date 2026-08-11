import { APIRequestContext } from '@playwright/test';
import { TestData } from '../tests/test-data/test-data';

const BASE_URL = TestData.apiBaseURL;

export class CartApi {
  private request: APIRequestContext;
  private token: string;

  constructor(request: APIRequestContext, token: string) {
    this.request = request;
    this.token = token;
  }

  private get headers() {
    return { Authorization: `Bearer ${this.token}` };
  }

  async createCart() {
    return await this.request.post(`${BASE_URL}/carts`, {
      headers: this.headers,
      data: {},
    });
  }

  async addItem(cartId: string, productId: string, quantity: number) {
    return await this.request.post(`${BASE_URL}/carts/${cartId}`, {
      headers: this.headers,
      data: { product_id: productId, quantity },
    });
  }

  async getCart(cartId: string) {
    return await this.request.get(`${BASE_URL}/carts/${cartId}`, {
      headers: this.headers,
    });
  }

  async deleteItem(cartId: string, itemId: string) {
    return await this.request.delete(`${BASE_URL}/carts/${cartId}/items/${itemId}`, {
      headers: this.headers,
    });
  }
}
