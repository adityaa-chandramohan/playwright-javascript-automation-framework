import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class NavigationPage extends BasePage {
  private readonly navMenu    = this.page.getByRole('navigation');
  private readonly userMenu   = this.page.getByTestId('user-menu');
  private readonly logoutBtn  = this.page.getByRole('menuitem', { name: /logout/i });

  constructor(page: Page) {
    super(page);
  }

  async navigateTo(section: string) {
    await this.click(this.navMenu.getByRole('link', { name: section }));
    await this.waitForPageLoad();
  }

  async logout() {
    await this.click(this.userMenu);
    await this.click(this.logoutBtn);
  }

  async assertNavVisible() {
    await this.assertVisible(this.navMenu);
  }
}
