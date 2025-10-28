import { expect, Page } from '@playwright/test';

export class Plans {
    get testRows() { return this.page.getByTestId('test-case-link') }

    constructor(readonly page: Page) { }

    async createPlan(name: string) {
        await this.page.getByTestId('create-plan-btn').click();
        await this.page.getByTestId('plan-name').fill(name);
        await this.page.getByTestId('plan-description').fill('This is a test plan');
        await this.page.getByTestId('user-profile-dropdown-indicator').locator('svg').click();
        await this.page.getByText('Orange Admin').click();
        // await this.page.locator('div').filter({ hasText: /^Select item \*$/ }).getByRole('img').click();
        await this.page.getByTestId('browser-dropdown-indicator').locator('svg').click();
        await this.page.getByTestId('browser-dropdown-option-Chrome').getByRole('option', { name: 'Chrome' }).click();
    }

    async addTestWithStepsToPlan() {
        // Select the first test that has 1 or more steps (excluding 0 steps)
        const firstTestWithSteps = this.page.getByTestId('test-case-link').filter({ hasText: /[1-9]\d* steps/ }).first();
        await firstTestWithSteps.locator('label').click();
        await this.page.getByTestId('save-plan-button').click();
    }

    async runPlan() {
        const runButton = this.page.getByTestId('run-plan-button');
        await runButton.waitFor({ state: 'visible' });
        await expect(runButton).toBeEnabled();
        await runButton.click();
        await expect(this.page.getByText('The plan has been triggered')).toBeVisible();
    }

    async deletePlan(planName: string) {
        await this.page.getByTestId('nav-link-plans').click();

        // Wait for the plans page to load
        await this.page.waitForLoadState('networkidle');

        // Click on the plan list item (generic element with cursor pointer)
        const planElement = this.page.locator('div').filter({ hasText: planName }).first();
        await planElement.waitFor({ state: 'visible', timeout: 10000 });
        await planElement.click();

        const deleteButton = this.page.getByTestId('delete-plan-button');
        await deleteButton.waitFor({ state: 'visible', timeout: 10000 });
        await deleteButton.click();

        const confirmButton = this.page.getByTestId('confirm-btn');
        await confirmButton.waitFor({ state: 'visible', timeout: 10000 });
        await confirmButton.click();
    }
}

