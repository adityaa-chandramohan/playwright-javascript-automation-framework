import { test, expect } from '../../fixtures/base-fixtures';
import { TestUsers } from '../../utils/test-data';
import { allure } from 'allure-playwright';

test.describe('Authentication', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  test('@smoke - successful login redirects to dashboard', async ({ loginPage, page }) => {
    await allure.feature('Authentication');
    await allure.story('Login');
    await allure.severity('critical');

    await loginPage.login(TestUsers.standard.username, TestUsers.standard.password);

    await expect(page).toHaveURL(/dashboard/);
  });

  test('@regression - invalid credentials show error message', async ({ loginPage }) => {
    await allure.feature('Authentication');
    await allure.story('Login Validation');

    await loginPage.login('wrong_user', 'wrong_pass');

    await loginPage.assertErrorDisplayed();
  });

  test('@regression - empty username shows validation error', async ({ loginPage, page }) => {
    await allure.feature('Authentication');

    await page.getByRole('button', { name: /sign in/i }).click();

    await expect(page.getByLabel('Username')).toBeFocused();
  });

  test('@regression - locked account shows appropriate message', async ({ loginPage }) => {
    await allure.feature('Authentication');
    await allure.story('Account Lockout');

    await loginPage.login(TestUsers.locked.username, TestUsers.locked.password);

    await loginPage.assertErrorDisplayed('Account is locked');
  });

});
