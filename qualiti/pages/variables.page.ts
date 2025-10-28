import { Page } from '@playwright/test';

export type Variable = {
    key: string
    value: string
    desc: string
    isNumber?: boolean
}

export class VariablesPage {
    get variableRows() { return this.page.locator("[data-testid*='editable-list-row']") }

    // locators above constructor
    constructor(readonly page: Page) { }
    // functions below constructor

    async addVariable(variable: Variable) {
        await this.page.getByTestId('add-btn').click();
        // get the last variable row since newly added rows are at the end of the list
        const lastRow = this.variableRows.last()

        if (variable.isNumber) {
            await lastRow.getByTestId('type-dropdown-indicator').click();
            await this.page.getByRole('option', { name: 'Number' }).click();
        }


        await lastRow.getByTestId('key-input').fill(variable.key)
        await lastRow.getByTestId('value-input').fill(variable.value)
        await lastRow.getByTestId('description-input').fill(variable.desc)
        await lastRow.getByLabel('Save changes').click()
    }

    async deleteVariable(key: string) {
        const row = this.variableRows.filter({ hasText: key })
        await row.locator("[data-testid*='row-menu-button']").click()
        await row.getByTestId('menu-item-1').click()
        await this.page.getByTestId('confirm-btn').click()
    }
}
