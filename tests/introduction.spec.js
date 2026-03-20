const { test, expect } = require('@playwright/test');

test.describe('CrewAI Introduction Page', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to introduction page
    await page.goto('/en/introduction', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should load introduction page successfully', async ({ page }) => {
    // Verify page loaded
    await expect(page).toHaveURL(/introduction/, { timeout: 30000 });
    
    // Check for main content
    const contentArea = page.locator('main, [role="main"], .content');
    await expect(contentArea).toBeVisible({ timeout: 30000 });
  });

  test('should display navigation sidebar', async ({ page }) => {
    // Check for introduction link in navigation
    const introLink = page.getByRole('link', { name: 'Introduction' });
    await expect(introLink).toBeVisible({ timeout: 30000 });
    
    // Check for installation link
    const installLink = page.getByRole('link', { name: 'Installation' });
    await expect(installLink).toBeVisible({ timeout: 15000 });
    
    // Check for quickstart link
    const quickstartLink = page.getByRole('link', { name: 'Quickstart' });
    await expect(quickstartLink).toBeVisible({ timeout: 15000 });
  });

  test('should have expandable navigation sections', async ({ page }) => {
    // Wait for navigation to load
    await page.waitForTimeout(2000);
    
    // Test Strategy section toggle
    const strategyToggle = page.getByRole('button', { name: 'Toggle Strategy section' });
    if (await strategyToggle.isVisible()) {
      await strategyToggle.click();
      await page.waitForTimeout(1000);
    }
    
    // Test Agents section toggle
    const agentsToggle = page.getByRole('button', { name: 'Toggle Agents section' });
    if (await agentsToggle.isVisible()) {
      await agentsToggle.click();
      await page.waitForTimeout(1000);
    }
    
    // Test Crews section toggle
    const crewsToggle = page.getByRole('button', { name: 'Toggle Crews section' });
    if (await crewsToggle.isVisible()) {
      await crewsToggle.click();
      await page.waitForTimeout(1000);
    }
  });

  test('should navigate to core concept pages', async ({ page }) => {
    // Navigate to Agents page
    const agentsLink = page.getByRole('link', { name: 'Agents' });
    await expect(agentsLink).toBeVisible({ timeout: 30000 });
    await agentsLink.click();
    
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    await expect(page).toHaveURL(/agents/, { timeout: 15000 });
    
    // Go back
    await page.goBack({ waitUntil: 'networkidle', timeout: 30000 });
    
    // Navigate to Tasks page
    const tasksLink = page.getByRole('link', { name: 'Tasks' });
    await expect(tasksLink).toBeVisible({ timeout: 15000 });
    await tasksLink.click();
    
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    await expect(page).toHaveURL(/tasks/, { timeout: 15000 });
  });

  test('should display tools section navigation', async ({ page }) => {
    // Wait for tools section to load
    await page.waitForTimeout(2000);
    
    // Check for Tools overview link
    const toolsLink = page.getByRole('link', { name: 'Tools Overview' });
    if (await toolsLink.isVisible()) {
      await expect(toolsLink).toBeVisible();
    }
    
    // Check for Tools link (general)
    const generalToolsLink = page.getByRole('link', { name: 'Tools' });
    await expect(generalToolsLink).toBeVisible({ timeout: 15000 });
  });

  test('should have working page actions', async ({ page }) => {
    // Test copy page button
    const copyButton = page.getByRole('button', { name: 'Copy page' }).first();
    await expect(copyButton).toBeVisible({ timeout: 30000 });
    
    // Test more actions button
    const moreActionsButton = page.getByRole('button', { name: 'More actions' }).first();
    await expect(moreActionsButton).toBeVisible({ timeout: 15000 });
    await moreActionsButton.click();
    await page.waitForTimeout(1000);
  });

  test('should display feedback buttons', async ({ page }) => {
    // Scroll to bottom to find feedback buttons
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2000);
    
    // Check for thumbs up button
    const thumbsUpButton = page.getByRole('button', { name: 'feedback-thumbs-up' });
    await expect(thumbsUpButton).toBeVisible({ timeout: 15000 });
    
    // Check for thumbs down button
    const thumbsDownButton = page.getByRole('button', { name: 'feedback-thumbs-down' });
    await expect(thumbsDownButton).toBeVisible({ timeout: 15000 });
  });

  test('should navigate to next page', async ({ page }) => {
    // Look for next page link (Installation)
    const nextPageLink = page.getByRole('link', { name: /installation.*next/i });
    if (await nextPageLink.isVisible()) {
      await nextPageLink.click();
      await page.waitForLoadState('networkidle', { timeout: 30000 });
      await expect(page).toHaveURL(/installation/, { timeout: 15000 });
    }
  });
});