import { test, expect } from '@playwright/test';
import { ApiHelper } from '../../utils/api-helper';
import { TestData } from '../test-data/test-data';

test.describe('API - Cart Operations', () => {
  let apiHelper: ApiHelper;
  let token: string;

  test.beforeEach(async ({ request }) => {
    apiHelper = new ApiHelper(request);

    // Login to get token
    const loginResponse = await apiHelper.login(
      TestData.existingUser.email,
      TestData.existingUser.password
    );
    const loginBody = await loginResponse.json();
    token = loginBody.access_token;
  });

  test('TC-API-04: Create cart and add product @smoke', async () => {
    // Create a new cart
    const cartResponse = await apiHelper.createCart(token);
    expect([200, 201]).toContain(cartResponse.status());
    const cart = await cartResponse.json();
    expect(cart).toHaveProperty('id');

    // Get products to find a valid product ID
    const productsResponse = await apiHelper.getProducts(token);
    expect(productsResponse.status()).toBe(200);
    const productsBody = await productsResponse.json();
    const productId = productsBody.data[0].id;

    // Add product to cart
    const addResponse = await apiHelper.addItemToCart(cart.id, productId, 1, token);
    expect([200, 201]).toContain(addResponse.status());
  });

  test('TC-API-05: Add product with invalid quantity @regression', async () => {
    // Create a cart
    const cartResponse = await apiHelper.createCart(token);
    const cart = await cartResponse.json();

    // Get a product
    const productsResponse = await apiHelper.getProducts(token);
    const productsBody = await productsResponse.json();
    const productId = productsBody.data[0].id;

    // Try adding with quantity 0 — API returns 404 for invalid quantity
    const addResponse = await apiHelper.addItemToCart(cart.id, productId, 0, token);
    // The API may return 400, 404, or 422 for invalid quantity
    expect([400, 404, 422]).toContain(addResponse.status());
  });

  test('TC-API-08: Retrieve product list @regression', async () => {
    const response = await apiHelper.getProducts();

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toHaveProperty('data');
    expect(body.data.length).toBeGreaterThan(0);
    // Verify product structure
    expect(body.data[0]).toHaveProperty('id');
    expect(body.data[0]).toHaveProperty('name');
    expect(body.data[0]).toHaveProperty('price');
  });
});
