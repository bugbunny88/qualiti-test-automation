import { expect, Page } from '@playwright/test';
import { Credential } from '../models';

export class UserProfilesPage {
    get componentsTab() { return this.page.getByTestId('tab-1').getByText('Components') }
    get usePlaywrightCheckbox() { return this.page.getByText('Use Playwright to create step') }
    get usernameCredentialGrid() { return this.page.locator("[role=grid]").first() }
    get roleField() { return this.page.getByTestId('role-input') }
    get saveButton() { return this.page.getByLabel('Save changes') }
    get createCredentialButton() { return this.page.getByRole('button', { name: 'Add username/password' }) }

    getUsernameCredentialRow(role: string) {
        return this.usernameCredentialGrid
            .locator("[data-testid*='editable-list-row']")
            .filter({ hasText: role })
    }

    constructor(readonly page: Page) { }

    async addEnvironment(name: string, url: string) {
        await this.page.getByTestId('add-btn').click();
        await this.page.getByTestId('name-input').fill(name)
        await this.page.getByTestId('url-input').fill(url)
        await this.page.getByLabel('Save changes').click();
    }

    async deleteEnvironment(name: string) {
        await this.page.locator('[data-testid^="row-menu-button-"]').last().click();
        await this.page.getByTestId('menu-item-1').click();
        await this.page.getByTestId('confirm-btn').click();
    }

    async createLoginGroup(name: string, loginPathUrl: string) {
        await this.page.getByTestId('add-btn').click();
        await this.page.getByTestId('name-input').fill(name);
        await this.page.getByTestId('login_url_path-input').fill(loginPathUrl);
        await this.page.getByLabel('Save changes').click();
    }

    async deleteLoginGroup(name: string) {
        const row = this.page.locator("[data-testid*='editable-list-row']").filter({ hasText: name })

        await row.locator("[data-testid*='row-menu-button']").click();
        await this.page.getByTestId('menu-item-2').click();
        await this.page.getByTestId('confirm-btn').click();
    }

    async createCredential(credential: Credential) {
        await this.createCredentialButton.click();
        await this.roleField.fill(credential.role);
        await this.page.getByTestId('username-input').fill(credential.username);
        await this.page.getByTestId('password-input').fill(credential.password);
        await this.page.keyboard.press('Tab');
        // need a small delay to allow UI to "catch up" before clicking Save
        await this.page.waitForTimeout(1000);
        await this.saveButton.click();
    }

    async switchToCredentialsTab() {
        await this.page.getByTestId('tab-1').getByText('Components').click();
        await this.page.getByText('CREDENTIALS').click();
    }

    async deleteCredential(role: string) {
        const row = this.getUsernameCredentialRow(role)
        await row.locator("[data-testid*='row-menu-button']").click();
        await this.page.getByRole("button", { name: "Delete" }).click();
        await this.page.getByTestId('confirm-btn').click();
    }

    async addLoginStep(description: string) {
        await this.page.getByTestId('add-step-button').click();
        await this.page.getByTestId('step-description').fill(description);
        await this.page.getByRole('button', { name: 'Save Steps' }).click();
    }

    async deleteLoginStep(description: string) {
        await this.page.getByRole('button', { name: description }).getByTestId('row-menu-button-1').click()
        await this.page.getByTestId('delete-step-1').click()
        await this.page.getByRole('button', { name: 'Save Steps' }).click();
    }
}
