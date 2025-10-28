import { generateLetterString, generateNumberString } from '../../qualiti/utils';
import { test, expect } from '../fixtures';

test('user can add a text variable', async ({ page, qualiti }) => {
    const key = `company_name_${generateLetterString()}`
    const value = `Nike: ${generateLetterString()}`
    const desc = `company name to use across various tests`

    await qualiti.sidenav.variablesLink.click()
    await qualiti.variables.addVariable({ key, value, desc })

    // Verify variable was added to the table
    const variableRow = qualiti.variables.variableRows.filter({ hasText: key });
    await expect(variableRow).toBeVisible();
    await expect(variableRow).toContainText(value);
    await expect(variableRow).toContainText(desc);

    await qualiti.variables.deleteVariable(key)
    // Verify variable was removed from the table
    await expect(variableRow).not.toBeVisible();
});

test('user can add a number variable', async ({ page, qualiti }) => {
    const key = `postal_code${generateLetterString()}`
    const value = `12345${generateNumberString()}`
    const desc = `postal code to use across various tests`

    await qualiti.sidenav.variablesLink.click()
    await qualiti.variables.addVariable({ key, value, desc, isNumber: true })

    // Verify variable was added to the table
    const variableRow = qualiti.variables.variableRows.filter({ hasText: key });
    await expect(variableRow).toBeVisible();
    await expect(variableRow).toContainText(value);
    await expect(variableRow).toContainText(desc);

    await qualiti.variables.deleteVariable(key)
    // Verify variable was removed from the table
    await expect(variableRow).not.toBeVisible();
});