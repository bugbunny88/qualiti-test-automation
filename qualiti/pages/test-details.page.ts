import { test, expect, Page } from '@playwright/test';

export class TestDetailsPage {

    get stepsTab() { return this.page.getByTestId('tab-1') }
    get historyTab() { return this.page.getByTestId('tab-0') }

    constructor(readonly page: Page) { }

    async fillStep(description: string, stepType: 'Action' | 'Assertion' = 'Action') {
        await this.page.getByTestId('step-description').fill(description);

        if (stepType === 'Action') {
            await this.page.getByTestId('option-0-label').click();
        }
        else {
            await this.page.getByTestId('option-1-label').click();
        }
    }


    async waitForStatusToNotBe(statuses: string[], retries = 40, timeout = 5000) {
        await test.step('wait for status to not be: ', async () => {
            const statusCell = this.page.locator("[class*='tag__TagContainer']").first();
            for (let i = 0; i <= retries; i++) { // Max retries
                const status = await statusCell.textContent();
                if (status && !statuses.includes(status)) {
                    break; // Exit loop if status is neither Pending nor Running
                }
                await this.page.reload();
                await this.page.waitForTimeout(timeout); // Wait time seconds between checks
                expect(i).not.toEqual(retries)
            }
        })
    }
}
