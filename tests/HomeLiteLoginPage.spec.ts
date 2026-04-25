import { test, expect } from '../fixtures/fixtures';

// Email and password are read from `test-data/credentials.json` via the `credentials` fixture (loadCredentials).

test(
  'Homelite full login flow (form → submit → validate → app shell)',
  { tag: ['@smoke', '@sanity', '@regression'] },
  async ({ homeliteLoginPage, credentials, testData, page }) => {

    test.info().annotations.push(
      { type: 'module', description: 'Homelite UAT' },
      { type: 'flow', description: 'End-to-end login validation' },
    );

    // Step 1: Open page
    await test.step('Open Homelite login page', async () => {
      await homeliteLoginPage.open();
    });

    // Step 2: Validate form fields
    await test.step('Validate login form fields', async () => {
      await expect(homeliteLoginPage.emailField).toBeVisible({ timeout: 30000 });
      await expect(homeliteLoginPage.passwordField).toBeVisible();
      await expect(homeliteLoginPage.signInButton).toBeVisible();
    });

    // Step 3: Fill form and validate values
    await test.step('Fill login form', async () => {
      await homeliteLoginPage.fillLoginForm(credentials);

      await expect(homeliteLoginPage.emailField).toHaveValue(credentials.email);
      await expect(homeliteLoginPage.passwordField).toHaveValue(credentials.password);
    });

    // Step 4: Sign in
    await test.step('Click Sign In', async () => {
      await homeliteLoginPage.signIn(credentials);
    });

    // Step 5: Validate navigation
    await test.step('Validate successful login (URL)', async () => {
      await expect(page).toHaveURL(
        new RegExp(
          testData.homelite.urlAfterLoginContains.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
          'i'
        ),
        { timeout: 60000 }
      );
    });

    // Step 6: Validate app shell
    await test.step('Validate main application shell', async () => {
      await expect(homeliteLoginPage.appMain).toBeVisible({ timeout: 60000 });
    });
  }
);