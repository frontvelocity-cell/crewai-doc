const { test, expect } = require('@playwright/test');

test.describe('CrewAI Enterprise (AMP) Page', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to enterprise introduction page
    await page.goto('/en/enterprise/introduction', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should load enterprise page successfully', async ({ page }) => {
    // Verify page loaded
    await expect(page).toHaveURL(/enterprise.*introduction/, { timeout: 30000 });
    
    // Check for main content
    const contentArea = page.locator('main, [role="main"], .content');
    await expect(contentArea).toBeVisible({ timeout: 30000 });
  });

  test('should display AMP navigation section', async ({ page }) => {
    // Check for CrewAI AMP link
    const ampLink = page.getByRole('link', { name: 'CrewAI AMP' });
    await expect(ampLink).toBeVisible({ timeout: 30000 });
    
    // Check for Automations link
    const automationsLink = page.getByRole('link', { name: 'Automations' });
    await expect(automationsLink).toBeVisible({ timeout: 15000 });
    
    // Check for Crew Studio link
    const crewStudioLink = page.getByRole('link', { name: 'Crew Studio' });
    await expect(crewStudioLink).toBeVisible({ timeout: 15000 });
  });

  test('should display enterprise features', async ({ page }) => {
    // Wait for enterprise features to load
    await page.waitForTimeout(2000);
    
    // Check for Marketplace link
    const marketplaceLink = page.getByRole('link', { name: 'Marketplace' });
    await expect(marketplaceLink).toBeVisible({ timeout: 15000 });
    
    // Check for Agent Repositories link
    const agentReposLink = page.getByRole('link', { name: 'Agent Repositories' });
    await expect(agentReposLink).toBeVisible({ timeout: 15000 });
    
    // Check for Tools & Integrations link
    const toolsIntegrationsLink = page.getByRole('link', { name: 'Tools & Integrations' });
    await expect(toolsIntegrationsLink).toBeVisible({ timeout: 15000 });
  });

  test('should display security and compliance features', async ({ page }) => {
    // Check for PII Redaction link
    const piiRedactionLink = page.getByRole('link', { name: 'PII Redaction for Traces' });
    await expect(piiRedactionLink).toBeVisible({ timeout: 15000 });
    
    // Check for RBAC link
    const rbacLink = page.getByRole('link', { name: 'Role-Based Access Control (RBAC)' });
    await expect(rbacLink).toBeVisible({ timeout: 15000 });
    
    // Check for Traces link
    const tracesLink = page.getByRole('link', { name: 'Traces' });
    await expect(tracesLink).toBeVisible({ timeout: 15000 });
  });

  test('should display integration options', async ({ page }) => {
    // Scroll to see more integrations
    await page.evaluate(() => window.scrollBy(0, 500));
    await page.waitForTimeout(1000);
    
    // Check for popular integrations
    const asanaLink = page.getByRole('link', { name: 'Asana Integration' });
    await expect(asanaLink).toBeVisible({ timeout: 15000 });
    
    const githubIntegrationLink = page.getByRole('link', { name: 'GitHub Integration' });
    await expect(githubIntegrationLink).toBeVisible({ timeout: 15000 });
    
    const slackIntegrationLink = page.getByRole('link', { name: 'Slack Integration' });
    await expect(slackIntegrationLink).toBeVisible({ timeout: 15000 });
    
    const salesforceLink = page.getByRole('link', { name: 'Salesforce Integration' });
    await expect(salesforceLink).toBeVisible({ timeout: 15000 });
  });

  test('should display Google Workspace integrations', async ({ page }) => {
    // Scroll to Google integrations section
    await page.evaluate(() => window.scrollBy(0, 800));
    await page.waitForTimeout(1000);
    
    // Check for Google integrations
    const gmailLink = page.getByRole('link', { name: 'Gmail Integration' });
    await expect(gmailLink).toBeVisible({ timeout: 15000 });
    
    const googleDocsLink = page.getByRole('link', { name: 'Google Docs Integration' });
    await expect(googleDocsLink).toBeVisible({ timeout: 15000 });
    
    const googleSheetsLink = page.getByRole('link', { name: 'Google Sheets Integration' });
    await expect(googleSheetsLink).toBeVisible({ timeout: 15000 });
    
    const googleDriveLink = page.getByRole('link', { name: 'Google Drive Integration' });
    await expect(googleDriveLink).toBeVisible({ timeout: 15000 });
  });

  test('should display Microsoft integrations', async ({ page }) => {
    // Scroll to Microsoft integrations
    await page.evaluate(() => window.scrollBy(0, 1000));
    await page.waitForTimeout(1000);
    
    // Check for Microsoft integrations
    const outlookLink = page.getByRole('link', { name: 'Microsoft Outlook Integration' });
    await expect(outlookLink).toBeVisible({ timeout: 15000 });
    
    const teamsLink = page.getByRole('link', { name: 'Microsoft Teams Integration' });
    await expect(teamsLink).toBeVisible({ timeout: 15000 });
    
    const oneDriveLink = page.getByRole('link', { name: 'Microsoft OneDrive Integration' });
    await expect(oneDriveLink).toBeVisible({ timeout: 15000 });
    
    const wordLink = page.getByRole('link', { name: 'Microsoft Word Integration' });
    await expect(wordLink).toBeVisible({ timeout: 15000 });
  });

  test('should display deployment section', async ({ page }) => {
    // Scroll to deployment section
    await page.evaluate(() => window.scrollBy(0, 1200));
    await page.waitForTimeout(1000);
    
    // Check for deployment links
    const buildCrewLink = page.getByRole('link', { name: 'Build Crew' });
    await expect(buildCrewLink).toBeVisible({ timeout: 15000 });
    
    const deployAmpLink = page.getByRole('link', { name: 'Deploy to AMP' });
    await expect(deployAmpLink).toBeVisible({ timeout: 15000 });
    
    const kickoffCrewLink = page.getByRole('link', { name: 'Kickoff Crew' });
    await expect(kickoffCrewLink).toBeVisible({ timeout: 15000 });
  });

  test('should navigate to automations page', async ({ page }) => {
    // Click on Automations link
    const automationsLink = page.getByRole('link', { name: 'Automations' });
    await expect(automationsLink).toBeVisible({ timeout: 30000 });
    await automationsLink.click();
    
    // Wait for navigation
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Verify navigation
    await expect(page).toHaveURL(/automations/, { timeout: 15000 });
  });

  test('should have working enterprise trial link', async ({ page }) => {
    // Check for Start Cloud Trial link in header
    const trialLink = page.getByRole('link', { name: 'Start Cloud Trial' });
    await expect(trialLink).toBeVisible({ timeout: 30000 });
    
    // Verify it's a link (don't click as it goes to external site)
    await expect(trialLink).toHaveAttribute('href', /.+/);
  });
});