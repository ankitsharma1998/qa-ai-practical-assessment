import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { HomePage } from '../../pages/HomePage';
import { TestData } from '../test-data/test-data';

test.describe('User Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('TC-UI-03: Successful login with valid credentials @smoke', async ({ page }) => {
    await loginPage.login(TestData.existingUser.email, TestData.existingUser.password);

    // User should be redirected to account or home page
    await expect(page).toHaveURL(/\/(account|)$/, { timeout: 15000 });
    // Verify user menu is visible (indicates logged in state)
    await expect(page.locator('[data-test="nav-menu"]')).toBeVisible({ timeout: 10000 });
  });

  test('TC-UI-04: Login with invalid password shows error @regression', async ({ page }) => {
    await loginPage.login(TestData.existingUser.email, 'wrongpassword123');

    // Error message should appear
    await expect(loginPage.errorMessage).toBeVisible({ timeout: 10000 });
  });
});
