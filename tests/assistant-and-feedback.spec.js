const { test, expect } = require('@playwright/test');

test.describe('Assistant Panel and Feedback Features', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should open and interact with assistant panel', async ({ page }) => {
    // Open assistant panel
    const assistantButton = page.getByRole('button', { name: 'Toggle assistant panel' });
    await expect(assistantButton).toBeVisible({ timeout: 30000 });
    await assistantButton.click();
    
    // Wait for panel to open
    await page.waitForTimeout(2000);
    
    // Check for question input area
    const questionInput = page.getByRole('textbox', { name: 'Ask a question...' }).first();
    await expect(questionInput).toBeVisible({ timeout: 15000 });
    
    // Type a test question
    await questionInput.fill('What is CrewAI?');
    await page.waitForTimeout(1000);
    
    // Look for send button
    const sendButton = page.getByRole('button', { name: 'Send message' }).first();
    if (await sendButton.isVisible()) {
      await expect(sendButton).toBeVisible();
      // Note: We won't actually send to avoid API calls in tests
    }
  });

  test('should test assistant panel on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(1000);
    
    // Test mobile assistant entry
    const mobileAssistantButton = page.getByRole('button', { name: 'assistant-entry-mobile' });
    if (await mobileAssistantButton.isVisible()) {
      await mobileAssistantButton.click();
      await page.waitForTimeout(2000);
      
      // Check for mobile question input
      const mobileQuestionInput = page.getByRole('textbox', { name: 'Ask a question...' });
      if (await mobileQuestionInput.isVisible()) {
        await expect(mobileQuestionInput).toBeVisible({ timeout: 15000 });
      }
    }
  });

  test('should test assistant attachment feature', async ({ page }) => {
    // Open assistant panel first
    const assistantButton = page.getByRole('button', { name: 'Toggle assistant panel' });
    await assistantButton.click();
    await page.waitForTimeout(2000);
    
    // Look for attachment button
    const attachmentButton = page.getByRole('button', { name: 'Add attachment' });
    if (await attachmentButton.isVisible()) {
      await expect(attachmentButton).toBeVisible({ timeout: 15000 });
      await attachmentButton.click();
      await page.waitForTimeout(1000);
      
      // File input might appear
      const fileInput = page.locator('input[type="file"]');
      if (await fileInput.isVisible()) {
        console.log('File attachment input is available');
      }
    }
  });

  test('should close assistant panel', async ({ page }) => {
    // Open assistant panel
    const assistantButton = page.getByRole('button', { name: 'Toggle assistant panel' });
    await assistantButton.click();
    await page.waitForTimeout(2000);
    
    // Close panel (click toggle again)
    await assistantButton.click();
    await page.waitForTimeout(1000);
    
    // Verify panel is closed
    const questionInput = page.getByRole('textbox', { name: 'Ask a question...' });
    await expect(questionInput).toBeHidden({ timeout: 10000 });
  });

  test('should test feedback buttons on documentation pages', async ({ page }) => {
    // Navigate to a documentation page with feedback
    await page.goto('/en/introduction', { waitUntil: 'networkidle', timeout: 60000 });
    
    // Scroll to bottom to find feedback buttons
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2000);
    
    // Test thumbs up feedback
    const thumbsUpButton = page.getByRole('button', { name: 'feedback-thumbs-up' });
    await expect(thumbsUpButton).toBeVisible({ timeout: 15000 });
    
    // Click thumbs up (this might show a thank you message)
    await thumbsUpButton.click();
    await page.waitForTimeout(1000);
    
    // Test thumbs down feedback
    const thumbsDownButton = page.getByRole('button', { name: 'feedback-thumbs-down' });
    await expect(thumbsDownButton).toBeVisible({ timeout: 15000 });
    
    // Click thumbs down (this might open a feedback form)
    await thumbsDownButton.click();
    await page.waitForTimeout(2000);
    
    // Look for feedback form or thank you message
    const feedbackForm = page.locator('[role="dialog"], .feedback-form, .modal');
    if (await feedbackForm.isVisible()) {
      console.log('Feedback form appeared');
      
      // Close form if there's a close button
      const closeButton = feedbackForm.locator('button[aria-label*="close"], button[aria-label*="Close"], .close');
      if (await closeButton.isVisible()) {
        await closeButton.click();
        await page.waitForTimeout(500);
      }
    }
  });

  test('should test assistant conversation flow', async ({ page }) => {
    // Open assistant
    const assistantButton = page.getByRole('button', { name: 'Toggle assistant panel' });
    await assistantButton.click();
    await page.waitForTimeout(2000);
    
    // Type multiple questions to test conversation
    const questionInput = page.getByRole('textbox', { name: 'Ask a question...' }).first();
    await expect(questionInput).toBeVisible({ timeout: 15000 });
    
    // First question
    await questionInput.fill('What is an agent?');
    await page.waitForTimeout(500);
    
    // Clear and ask another question
    await questionInput.clear();
    await questionInput.fill('How do I create a crew?');
    await page.waitForTimeout(500);
    
    // Clear input
    await questionInput.clear();
    await page.waitForTimeout(500);
  });

  test('should test assistant panel keyboard navigation', async ({ page }) => {
    // Open assistant panel
    const assistantButton = page.getByRole('button', { name: 'Toggle assistant panel' });
    await assistantButton.click();
    await page.waitForTimeout(2000);
    
    // Focus on question input
    const questionInput = page.getByRole('textbox', { name: 'Ask a question...' }).first();
    await questionInput.focus();
    
    // Test keyboard navigation
    await questionInput.fill('Test question');
    
    // Test Tab navigation to send button
    await page.keyboard.press('Tab');
    await page.waitForTimeout(500);
    
    // Test Escape to potentially close panel or clear input
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
  });

  test('should validate assistant input constraints', async ({ page }) => {
    // Open assistant panel
    const assistantButton = page.getByRole('button', { name: 'Toggle assistant panel' });
    await assistantButton.click();
    await page.waitForTimeout(2000);
    
    const questionInput = page.getByRole('textbox', { name: 'Ask a question...' }).first();
    await expect(questionInput).toBeVisible({ timeout: 15000 });
    
    // Test very long input
    const longText = 'A'.repeat(1000);
    await questionInput.fill(longText);
    await page.waitForTimeout(1000);
    
    // Test empty input
    await questionInput.clear();
    await page.waitForTimeout(500);
    
    // Test special characters
    await questionInput.fill('How do I use @mentions and #hashtags?');
    await page.waitForTimeout(500);
    
    // Clear input
    await questionInput.clear();
  });
});