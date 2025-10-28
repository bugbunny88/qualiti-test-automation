import { expect, Page } from '@playwright/test';
import { generateUniqueString } from '../utils';

export type CreateManualTestInput = {
    name: string;
    desc: string;
    folder: string;
}

export type CreateTestWithStepsInput = CreateManualTestInput & {
    profile: string;
    url?: string;
}

export class TestLibrary {
    get testRows() { return this.page.getByTestId('test-case-link') }

    constructor(readonly page: Page) { }

    getFolder(name: string | RegExp) {
        const folder = this.page.getByTestId("select-folder").locator("div").filter({ hasText: name })
        return folder
    }

    getTest(name: string | RegExp) {
        return this.page.getByText(name)
    }

    async createManualTest(test: CreateManualTestInput) {
        await this.page.getByTestId('create-test-btn').click();
        await this.page.getByTestId('test-name').fill(test.name);
        await this.page.getByTestId('test-description').fill(test.desc);
        await this.page.getByTestId('folder-dropdown').locator('div').filter({ hasText: 'Select folder' }).nth(1).click();
        await this.page.getByRole('option', { name: test.folder }).click();
        await this.page.getByTestId('confirm-btn').click();
    }

    async createTest(test: CreateTestWithStepsInput) {
        await this.page.getByTestId('create-test-btn').click();
        await this.page.getByTestId('test-name').fill(test.name);
        await this.page.getByTestId('test-description').fill(test.desc);
        await this.page.getByTestId('generate-steps-checkbox').check();
        await this.page.getByTestId('profile-dropdown-indicator').locator('svg').click();
        await this.page.getByText(test.profile).click();
        if (test.url) {
            await this.page.getByTestId('starting-url').fill(test.url);
        }
        await this.page.getByTestId('confirm-btn').click();
    }



    async createFolder(name: string) {
        await this.page.waitForTimeout(2000)
        // there are multiple "create-folder-btn" elements on the page
        await this.page.getByTestId('create-folder-btn').first().click()
        await this.page.getByTestId('folder-name-input').fill(name);
        await this.page.getByTestId('profile-dropdown-indicator').locator('div').click()
        await this.page.getByText('Orange Admin').click();
        await this.page.getByTestId('confirm-btn').click();
    }

    async deleteFirstStep() {
        // Get the first step element
        const firstStep = this.page.getByTestId('step-description').first();
        const stepName1 = await firstStep.textContent();

        // Click the more options button for the first step
        await this.page.getByTestId('row-menu-button-0').click();
        await this.page.getByTestId('delete-step-button').click();
        await this.page.getByTestId('confirm-btn').click();

    }


    async deleteTest(name: string) {
        await this.page.getByTestId('test-case-link').filter({ hasText: name }).locator('label').click();
        await this.page.getByTestId('delete-test-button').click();
        await this.page.getByTestId('confirm-btn').click();
        await expect(this.page.getByTestId('confirm-btn')).not.toBeVisible()
    }

    async deleteFolder(name: string) {
        const folderName = name.slice(0, 14) // the UI truncates the folder name to 14 characters
        const folder = this.page.getByTestId('select-folder').filter({ hasText: folderName });
        // Hover the folder first to make the menu button visible
        await folder.hover();
        await this.page.waitForTimeout(100); // Give the UI a moment to show the ellipsis button
        await folder.getByTestId('show-folder-options-menu').click();
        await this.page.getByRole('button', { name: 'Delete folder' }).click();
        await this.page.getByTestId('confirm-btn').click();
    }

    async searchTest(title: string) {
        const searchInput = this.page.getByTestId('search-inp')
        await searchInput.clear()
        await searchInput.pressSequentially(title)
    }

    /**
 * Clicks the 'Status' filter dropdown and selects 'Failed'.
 */
    async filterByFailed() {
        await this.page.getByTestId('open-filter-btn').click();
        await this.page.getByTestId('add-filter-btn').click();

        // Wait for the filter UI to be ready
        await this.page.waitForLoadState('networkidle');

        // Select a filter type - wait for it to be stable first
        const filterTypeDropdown = this.page.locator('input[id^="react-select-"][id$="-input"]').first();
        await filterTypeDropdown.waitFor({ state: 'visible', timeout: 10000 });
        await filterTypeDropdown.click();

        // Wait for options to appear and click Status option with retry logic
        await this.page.waitForTimeout(500); // Give React Select time to render options
        const statusOption = this.page.getByRole('option', { name: 'Status' });
        await statusOption.waitFor({ state: 'visible', timeout: 10000 });

        // Use force click to avoid interception issues
        await statusOption.click({ force: true });

        // Wait for the second dropdown to appear after selecting filter type
        await this.page.waitForTimeout(1000);

        // Look for all react-select inputs - there should be 2 after selecting filter type
        await this.page.waitForFunction(
            'document.querySelectorAll(\'input[id^="react-select-"][id$="-input"]\').length >= 2',
            { timeout: 10000 }
        );

        // Now click on the second (value) dropdown
        const allFilterInputs = this.page.locator('input[id^="react-select-"][id$="-input"]');
        const valueDropdown = allFilterInputs.nth(1); // Second dropdown should be the value dropdown
        await valueDropdown.waitFor({ state: 'visible', timeout: 10000 });
        await valueDropdown.click();

        // Select the "Failed" filter value with similar approach
        await this.page.waitForTimeout(500);

        // Try different possible names for failed status
        let failedOption = this.page.getByRole('option', { name: 'Failed' });
        let optionFound = await failedOption.count() > 0;

        if (!optionFound) {
            failedOption = this.page.getByRole('option', { name: 'Fail' });
            optionFound = await failedOption.count() > 0;
        }

        if (!optionFound) {
            failedOption = this.page.getByRole('option', { name: /fail/i });
            optionFound = await failedOption.count() > 0;
        }

        if (!optionFound) {
            throw new Error('Failed status option not found in dropdown. This may indicate no failed tests exist.');
        }

        await failedOption.first().waitFor({ state: 'visible', timeout: 10000 });
        await failedOption.first().click({ force: true });

        // Wait before applying the filter
        await this.page.waitForTimeout(500);

        // Close any open dropdowns first by pressing Escape
        await this.page.keyboard.press('Escape');
        await this.page.waitForTimeout(300);

        // Apply the filter
        const saveButton = this.page.getByRole('button', { name: /save & apply/i });
        await saveButton.waitFor({ state: 'visible', timeout: 10000 });
        await saveButton.click({ force: true });
    }

    /**
     * Verifies that all visible test rows have status 'failed' or that no tests are visible if there are no failed tests.
     */
    async expectAllVisibleTestsAreFailed() {
        // Wait for the filter to be applied
        await this.page.waitForTimeout(2000);

        const rows = await this.page.locator('[data-testid="test-case-link"]').all();

        if (rows.length === 0) {
            // No tests visible - check if there's a "no tests found" message
            const noTestsMessage = this.page.getByText('No test cases found').or(this.page.getByText('No tests match your criteria'));
            await expect(noTestsMessage).toBeVisible({ timeout: 5000 });
        } else {
            // If there are tests visible, they should be failed tests
            // Look for failed status indicators - these might be in badges, icons, or status cells
            for (const row of rows) {
                // Check for failed status in various possible locations
                const failedTextCount = await row.locator('text=/failed/i').count();
                const failedAttributeCount = await row.locator('[data-status*="fail"]').count();
                const failedClassCount = await row.locator('.status-failed, .failed').count();

                const hasFailedStatus = failedTextCount > 0 || failedAttributeCount > 0 || failedClassCount > 0;
                expect(hasFailedStatus).toBeTruthy();
            }
        }
    }
}
