import { test, expect } from '@playwright/test';

test.describe('AI Interview Platform User Journey', () => {
  
  test('should allow a user to navigate the landing page and go to login', async ({ page }) => {
    await page.goto('/');
    
    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/AI Interview/);
    
    // Verify the hero text exists
    const heroText = page.locator('h1');
    await expect(heroText).toContainText('Master Your Next Interview');

    // Click the "Start Practicing" button which should lead to registration or login
    await page.click('text=Start Practicing');
    
    // Verify we navigated to the register page
    await expect(page).toHaveURL(/.*register/);
  });

  test('should allow a user to register and see the dashboard', async ({ page }) => {
    // Note: In a real E2E test, we would hit the real API or mock it.
    // Assuming backend is running locally with MOCK_AI=true
    
    await page.goto('/register');
    
    await page.fill('input[type="text"]', 'E2E Test User');
    await page.fill('input[type="email"]', `e2e_user_${Date.now()}@example.com`);
    await page.fill('input[type="password"]', 'password123');
    
    // Click submit
    await page.click('button[type="submit"]');
    
    // Should navigate to dashboard
    // Depending on network speed, we might need a timeout
    await expect(page).toHaveURL(/.*dashboard/, { timeout: 10000 });
    
    // Check for dashboard elements
    await expect(page.locator('text=Welcome back')).toBeVisible();
  });

  test('should allow navigating to create interview', async ({ page }) => {
    // For this test, we need to bypass auth or assume local storage is populated
    // Playwright has ways to inject state, but let's test the unauthenticated redirect first
    await page.goto('/interview/create');
    
    // If not authenticated, we should be kicked to login
    await expect(page).toHaveURL(/.*login/);
  });

  test('should load the interactive demo page', async ({ page }) => {
    await page.goto('/demo');
    await expect(page.locator('text=Interactive Demo')).toBeVisible();
    await expect(page.locator('text=Backend Engineer')).toBeVisible();
  });
});
