const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const timestamp = Date.now();
  const randomEmail = `hotfix_${timestamp}@example.com`;
  const password = 'Password123!';

  try {
    console.log('Testing Registration...');
    await page.goto('http://localhost:5173/register');
    await page.waitForLoadState('networkidle');
    await page.fill('input[type="text"]', 'Hotfix User');
    await page.fill('input[type="email"]', randomEmail);
    await page.fill('input[type="password"]', password);
    await page.click('button[type="submit"]');
    
    // Should navigate to login with ?registered=true
    await page.waitForURL('**/login?registered=true');
    console.log('Successfully navigated to login after registration');

    console.log('Testing Login without manual email verification...');
    // Login form fields might still be populated or we need to fill them
    await page.fill('input[type="email"]', randomEmail);
    await page.fill('input[type="password"]', password);
    await page.click('button[type="submit"]');
    
    // Should navigate to onboarding due to ?registered=true
    await page.waitForURL('**/onboarding');
    console.log('Successfully navigated to onboarding after login');

    // Complete onboarding quickly to reach dashboard
    await page.waitForSelector('text=Frontend Developer');
    await page.click('text=Frontend Developer');
    await page.click('button:has-text("Next")');
    await page.waitForTimeout(500);
    await page.click('button:has-text("Next")');
    await page.waitForTimeout(500);
    await page.click('button:has-text("Generate Roadmap")');
    
    await page.waitForURL('**/dashboard', { timeout: 30000 });
    console.log('Successfully navigated to dashboard. Verification PASS.');
    
  } catch (error) {
    console.error('Error during browser flow:', error);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
