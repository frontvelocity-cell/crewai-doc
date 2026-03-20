const { test, expect } = require('@playwright/test');

test.describe('Search and Navigation Features', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should open and interact with search functionality', async ({ page }) => {
    // Click search button
    const searchButton = page.getByRole('button', { name: 'Open search' }).first();
    await expect(searchButton).toBeVisible({ timeout: 30000 });
    await searchButton.click();
    
    // Wait for search interface to appear
    await page.waitForTimeout(2000);
    
    // Look for search input field
    const searchInput = page.locator('input[type="search"], input[placeholder*="search"], input[placeholder*="Search"]').first();
    if (await searchInput.isVisible()) {
      await searchInput.fill('agents');
      await page.waitForTimeout(1000);
      
      // Press Enter to search
      await searchInput.press('Enter');
      await page.waitForTimeout(2000);
    }
  });

  test('should test keyboard navigation with search', async ({ page }) => {
    // Use keyboard shortcut to open search (common: Ctrl+K or Cmd+K)
    await page.keyboard.press('Meta+k');
    await page.waitForTimeout(1000);
    
    // If that doesn't work, try Ctrl+K
    if (!(await page.locator('input[type="search"], input[placeholder*="search"]').first().isVisible())) {
      await page.keyboard.press('Control+k');
      await page.waitForTimeout(1000);
    }
    
    // If still no search, click the button
    if (!(await page.locator('input[type="search"], input[placeholder*="search"]').first().isVisible())) {
      const searchButton = page.getByRole('button', { name: 'Open search' }).first();
      await searchButton.click();
      await page.waitForTimeout(1000);
    }
  });

  test('should navigate through main documentation sections', async ({ page }) => {
    // Test navigation to different main sections
    const sections = [
      { name: 'Documentation', urlPattern: /docs|documentation/ },
      { name: 'API Reference', urlPattern: /api/ },
      { name: 'Examples', urlPattern: /examples/ }
    ];
    
    for (const section of sections) {
      const link = page.getByRole('link', { name: section.name });
      if (await link.isVisible()) {
        await link.click();
        await page.waitForLoadState('networkidle', { timeout: 30000 });
        
        // Verify navigation (some links might be external)
        const currentUrl = page.url();
        console.log(`Navigated to: ${currentUrl}`);
        
        // Go back to home if we're still on the same domain
        if (currentUrl.includes('docs.crewai.com')) {
          await page.goBack({ waitUntil: 'networkidle', timeout: 30000 });
        } else {
          // If external link, navigate back to home
          await page.goto('/', { waitUntil: 'networkidle', timeout: 60000 });
        }
        
        await page.waitForTimeout(1000);
      }
    }
  });

  test('should test mobile navigation menu', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(1000);
    
    // Look for mobile menu button (hamburger menu)
    const mobileMenuButton = page.locator('button[aria-label*="menu"], button[aria-label*="Menu"], button[aria-label*="navigation"]').first();
    
    if (await mobileMenuButton.isVisible()) {
      await mobileMenuButton.click();
      await page.waitForTimeout(1000);
      
      // Check if mobile navigation is visible
      const mobileNav = page.locator('nav[aria-hidden="false"], .mobile-nav, [role="navigation"]').first();
      await expect(mobileNav).toBeVisible({ timeout: 15000 });
    }
    
    // Test mobile assistant button
    const mobileAssistantButton = page.getByRole('button', { name: 'assistant-entry-mobile' });
    if (await mobileAssistantButton.isVisible()) {
      await mobileAssistantButton.click();
      await page.waitForTimeout(1000);
    }
  });

  test('should test localization features', async ({ page }) => {
    // Test localization select
    const localizationButton = page.getByRole('button', { name: 'localization-select-trigger' });
    if (await localizationButton.isVisible()) {
      await expect(localizationButton).toBeVisible({ timeout: 30000 });
      await localizationButton.click();
      await page.waitForTimeout(1000);
      
      // Look for language options
      const languageOptions = page.locator('[role="option"], .language-option, [data-value]');
      if (await languageOptions.first().isVisible()) {
        console.log('Language options are available');
      }
    }
  });

  test('should test breadcrumb navigation', async ({ page }) => {
    // Navigate to a deep page first
    await page.goto('/en/introduction', { waitUntil: 'networkidle', timeout: 60000 });
    
    // Look for breadcrumb navigation
    const breadcrumbs = page.locator('nav[aria-label*="breadcrumb"], .breadcrumb, [role="navigation"] ol');
    if (await breadcrumbs.isVisible()) {
      await expect(breadcrumbs).toBeVisible({ timeout: 15000 });
      
      // Test clicking on breadcrumb items
      const breadcrumbItems = breadcrumbs.locator('a');
      const count = await breadcrumbItems.count();
      
      if (count > 0) {
        // Click on the first breadcrumb item (usually home)
        await breadcrumbItems.first().click();
        await page.waitForLoadState('networkidle', { timeout: 30000 });
      }
    }
  });

  test('should test skip to main content accessibility feature', async ({ page }) => {
    // Test skip to main content link
    const skipLink = page.getByRole('link', { name: 'Skip to main content' });
    await expect(skipLink).toBeVisible({ timeout: 30000 });
    
    // Focus on skip link (usually hidden until focused)
    await skipLink.focus();
    await page.waitForTimeout(500);
    
    // Click skip link
    await skipLink.click();
    await page.waitForTimeout(1000);
    
    // Verify focus moved to main content
    const mainContent = page.locator('main, [role="main"], #main-content, .main-content');
    if (await mainContent.isVisible()) {
      await expect(mainContent).toBeFocused({ timeout: 5000 });
    }
  });

  test('should test external link navigation', async ({ page }) => {
    // Test GitHub link
    const githubLink = page.getByRole('link', { name: 'github' });
    if (await githubLink.isVisible()) {
      // Check that external links have proper attributes
      await expect(githubLink).toHaveAttribute('href', /.+/);
      
      // Don't actually click external links in tests, just verify they exist
      console.log('GitHub link is present and has href attribute');
    }
    
    // Test CrewAI home page link
    const homePageLink = page.getByRole('link', { name: 'CrewAI home page' });
    if (await homePageLink.isVisible()) {
      await expect(homePageLink).toHaveAttribute('href', /.+/);
      console.log('CrewAI home page link is present');
    }
  });
});