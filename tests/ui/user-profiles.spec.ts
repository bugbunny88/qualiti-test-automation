import { qualitiConfig } from '../../qualiti/config';
import { generateUniqueString } from '../../qualiti/utils';
import { test, expect } from '../fixtures';

test("user can add and delete a username & password credential", async ({ page, qualiti }) => {
    const credential = {
        role: `User ${generateUniqueString()}`,
        username: 'standard_user',
        password: 'secret_sauce'
    }

    await qualiti.sidenav.userProfilesLink.click()
    await qualiti.userProfiles.switchToCredentialsTab()
    await qualiti.userProfiles.createCredential(credential);

    const row = qualiti.userProfiles.getUsernameCredentialRow(credential.role)
    await expect(row).toBeVisible()

    await qualiti.userProfiles.deleteCredential(credential.role)
    await expect(row).not.toBeVisible();
});

test('user can add and delete an environment', async ({ page, qualiti, api, tokens: token }) => {
    const credentialsTab = page.locator('.tab.middle-tab')
    const environmentsTab = page.locator('.tab.left-tab')

    await qualiti.sidenav.userProfilesLink.click()
    await page.getByTestId('tab-1').getByText('Components').click();

    // 1. add an environment
    const uniqueName = `Example ${generateUniqueString()}`

    await qualiti.userProfiles.addEnvironment(uniqueName, 'https://example.com')
    await expect(page.getByText(uniqueName)).toBeVisible()

    // 2. delete environment
    await qualiti.userProfiles.deleteEnvironment(uniqueName)
    await expect(page.getByText(uniqueName)).not.toBeVisible();
})

test('user can add and delete a login step', async ({ page, qualiti }) => {

    await qualiti.sidenav.userProfilesLink.click()
    await qualiti.userProfiles.componentsTab.click()
    await page.getByText('LOGIN STEPS').click();
    await expect(page.getByText('LOGIN STEPS')).toBeVisible();

    // 1. create login step group
    const uniqueName = `The Internet ${generateUniqueString()}`

    await qualiti.userProfiles.createLoginGroup(uniqueName, '/');
    await expect(page.getByText(uniqueName)).toBeVisible();

    // 2. Add a login step
    await qualiti.userProfiles.addLoginStep('Test Step');
    await expect(page.getByText('Saving...')).toBeVisible();
    await expect(page.getByText('Test Step')).toBeVisible();

    // 3. delete login step
    await qualiti.userProfiles.deleteLoginStep('Test Step');
    await expect(page.getByText('Test Step')).not.toBeVisible();
    await expect(page.getByText('Saving...')).not.toBeVisible();

    // 4. delete login step group
    await qualiti.userProfiles.deleteLoginGroup(uniqueName)
    await expect(page.getByText(uniqueName)).not.toBeVisible();
})

test('user can add and delete login step group', async ({ page, qualiti }) => {

    await qualiti.sidenav.userProfilesLink.click()
    await qualiti.userProfiles.componentsTab.click()
    await page.getByText('LOGIN STEPS').click();
    await expect(page.getByText('LOGIN STEPS')).toBeVisible();

    // 1. create login step group
    const uniqueName = `The Internet ${generateUniqueString()}`

    await qualiti.userProfiles.createLoginGroup(uniqueName, '/');
    await expect(page.getByText(uniqueName)).toBeVisible();

    // 2. delete login step group
    await qualiti.userProfiles.deleteLoginGroup(uniqueName)
    await expect(page.getByText(uniqueName)).not.toBeVisible();
})
