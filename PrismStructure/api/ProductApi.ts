import { APIRequestContext } from '@playwright/test';
import { TestData } from '../tests/test-data/test-data';

const BASE_URL = TestData.apiBaseURL;

export class ProductApi {
  private request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async getProducts(token?: string) {
    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return await this.request.get(`${BASE_URL}/products`, { headers });
  }

  async getProductById(productId: string, token?: string) {
    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return await this.request.get(`${BASE_URL}/products/${productId}`, { headers });
  }
}
