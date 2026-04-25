import type { Locator, Page } from '@playwright/test';
import type { Credentials } from '../../utils/loadTestData';
import { BasePage } from '../BasePage';

/** Oakstone CMEssentials / Homelite UAT — Program Central login. */
export class HomeliteLoginPage extends BasePage {
  /** Homelite MKSAP form inputs (UAT). */
  readonly emailField: Locator;
  readonly passwordField: Locator;
  /** `input` control that submits the mobile login form. */
  readonly signInButton: Locator;
  /** Use after `signIn` to assert the app shell. */
  readonly appMain: Locator;
  private readonly appPath: string;

  constructor(page: Page, appPath: string) {
    super(page);
    this.appPath = appPath;
    this.appMain = page
      .getByRole('main')
      .or(page.locator('main, [class*="app-main"], [class*="content"]'))
      .first();
    this.emailField = page.locator(
      "xpath=//input[@id='cpsys_FormItem_LoginMKSAP_Username']",
    );
    this.passwordField = page.locator("xpath=//input[@id='cpsys_FormItem_LoginMKSAP_Password']");
    this.signInButton = page.locator(
      "xpath=//input[@id='cpsys_FormItem_LoginMKSAP_FormMobileLoginButton']",
    );
  }

  async open(): Promise<void> {
    await this.goto(this.appPath);
  }

  /** Fills Email and Password from `test-data/credentials.json` (no submit). */
  async fillLoginForm(credentials: Credentials): Promise<void> {
    await this.emailField.fill(credentials.email);
    await this.passwordField.fill(credentials.password);
  }

  async signIn(credentials: Credentials): Promise<void> {
    await this.fillLoginForm(credentials);
    await this.signInButton.click();
  }
}
