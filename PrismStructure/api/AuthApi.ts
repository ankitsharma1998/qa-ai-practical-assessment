import { APIRequestContext } from '@playwright/test';
import { TestData } from '../tests/test-data/test-data';

const BASE_URL = TestData.apiBaseURL;

export class AuthApi {
  private request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async register(user: {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    dob: string;
    address: string;
    city: string;
    state: string;
    country: string;
    postcode: string;
    phone: string;
  }) {
    return await this.request.post(`${BASE_URL}/users/register`, {
      data: user,
    });
  }

  async login(email: string, password: string) {
    return await this.request.post(`${BASE_URL}/users/login`, {
      data: { email, password },
    });
  }

  async getToken(email: string, password: string): Promise<string> {
    const response = await this.login(email, password);
    const body = await response.json();
    return body.access_token;
  }
}
