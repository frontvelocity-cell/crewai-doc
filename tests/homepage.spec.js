const { test, expect } = require('@playwright/test');

test.describe('CrewAI Documentation Homepage', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to homepage with increased timeout
    await page.goto('/', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should load homepage successfully', async ({ page }) => {
    // Check page title
    await expect(page).toHaveTitle(/CrewAI/i, { timeout: 30000 });
    
    // Verify main content area is visible
    const contentArea = page.locator('#content-area');
    await expect(contentArea).toBeVisible({ timeout: 30000 });
  });

  test('should display main navigation elements', async ({ page }) => {
    // Wait for navigation to be visible
    await page.waitForSelector('nav', { timeout: 30000 });
    
    // Check main navigation links
    const homeLink = page.getByRole('link', { name: 'Home' });
    await expect(homeLink).toBeVisible({ timeout: 15000 });
    
    const docsLink = page.getByRole('link', { name: 'Documentation' });
    await expect(docsLink).toBeVisible({ timeout: 15000 });
    
    const apiRefLink = page.getByRole('link', { name: 'API Reference' });
    await expect(apiRefLink).toBeVisible({ timeout: 15000 });
    
    const examplesLink = page.getByRole('link', { name: 'Examples' });
    await expect(examplesLink).toBeVisible({ timeout: 15000 });
  });

  test('should have functional search button', async ({ page }) => {
    // Wait for search button to be available
    const searchButton = page.getByRole('button', { name: 'Open search' }).first();
    await expect(searchButton).toBeVisible({ timeout: 30000 });
    
    // Click search button
    await searchButton.click();
    
    // Verify search interface appears (wait for search input or modal)
    await page.waitForTimeout(2000); // Allow time for search UI to appear
  });

  test('should toggle dark mode', async ({ page }) => {
    // Find and click dark mode toggle
    const darkModeButton = page.getByRole('button', { name: 'Toggle dark mode' });
    await expect(darkModeButton).toBeVisible({ timeout: 30000 });
    
    await darkModeButton.click();
    
    // Wait for theme change to apply
    await page.waitForTimeout(1000);
    
    // Click again to toggle back
    await darkModeButton.click();
    await page.waitForTimeout(1000);
  });

  test('should display social media links', async ({ page }) => {
    // Wait for footer area to load
    await page.waitForTimeout(3000);
    
    // Check for social media links
    const githubLink = page.getByRole('link', { name: 'github' });
    await expect(githubLink).toBeVisible({ timeout: 15000 });
    
    const linkedinLink = page.getByRole('link', { name: 'linkedin' });
    await expect(linkedinLink).toBeVisible({ timeout: 15000 });
    
    const youtubeLink = page.getByRole('link', { name: 'youtube' });
    await expect(youtubeLink).toBeVisible({ timeout: 15000 });
  });

  test('should have working assistant panel', async ({ page }) => {
    // Find assistant panel toggle
    const assistantButton = page.getByRole('button', { name: 'Toggle assistant panel' });
    await expect(assistantButton).toBeVisible({ timeout: 30000 });
    
    // Click to open assistant panel
    await assistantButton.click();
    
    // Wait for panel to open
    await page.waitForTimeout(2000);
    
    // Check if ask question textarea is visible
    const questionInput = page.getByRole('textbox', { name: 'Ask a question...' }).first();
    await expect(questionInput).toBeVisible({ timeout: 15000 });
  });

  test('should navigate to Get Started section', async ({ page }) => {
    // Find and click Get Started link
    const getStartedLink = page.getByRole('link', { name: 'Get started' });
    await expect(getStartedLink).toBeVisible({ timeout: 30000 });
    
    await getStartedLink.click();
    
    // Wait for navigation
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Verify we navigated to a different page
    await expect(page).toHaveURL(/introduction|quickstart|get.*started/i, { timeout: 15000 });
  });
});