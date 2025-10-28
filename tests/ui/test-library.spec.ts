import { test, expect } from '../fixtures';
import { generateUniqueString } from "../../qualiti/utils";

test('user can manually create, search and delete test', async ({ page, qualiti }) => {
    const testName = `Test Example ${generateUniqueString()}`
    const testDesc = 'example test description'

    // Create a manual test on the Test Library page
    await qualiti.sidenav.testLibraryLink.click();
    await qualiti.testLibrary.createManualTest({
        name: testName,
        desc: testDesc,
        folder: 'Buzz',
    })

    // Wait for the modal to disappear
    await expect(page.getByTestId('modal')).not.toBeVisible()

    await page.goBack()
    // Assert the test can be searched and is visible
    await qualiti.testLibrary.searchTest(testName)
    await page.waitForTimeout(3000) // Give more time for search to apply
    const testRow = page.getByRole('cell', { name: testName, exact: true })
    await expect(testRow).toBeVisible({ timeout: 10000 })

    // Delete the test
    await qualiti.testLibrary.deleteTest(testName)

    // Assert the test is deleted
    await expect(page.getByText('No test cases found')).toBeVisible({ timeout: 15_000 });
});

test('user can manually create and delete folder', async ({ page, qualiti }) => {
    const folderName = `Buzz: ${generateUniqueString()}`
    const folderNameLocator = page.getByText(folderName.slice(0, 14)) // the UI truncates the folder name to 14 characters

    // Create a folder
    await qualiti.testLibrary.createFolder(folderName)
    await page.reload()
    await expect(folderNameLocator).toBeVisible()

    // Delete the folder
    await qualiti.testLibrary.deleteFolder(folderName)
    await expect(folderNameLocator).not.toBeVisible()
});

test('user can manually create a test and generate test steps', { tag: '@slow' }, async ({ page, qualiti }) => {
    test.skip(!!process.env.CI, 'Long running test')
    test.setTimeout(300_000)
    const folderName = /^Claim$/
    const testName = 'Create Claim Request: ' + generateUniqueString()

    await qualiti.sidenav.testLibraryLink.click();
    // await page.getByTestId('option-0-label').getByText('dk-test').click();

    //1. Click on the claim's folder
    await qualiti.testLibrary.getFolder(folderName).click();

    //2. Create test
    await qualiti.testLibrary.createTest({
        name: testName,
        desc: "User can navigate to the claims page and create a claim request from the \'Assign Claim\' tab",
        folder: 'Claim',
        profile: 'Orange Admin',
        url: '/web/index.php/claim/assignClaim',
    })

    //3. Open test
    await expect(page.getByText(testName)).toBeVisible()
    await page.getByText(testName).click()
    await qualiti.testDetails.waitForStatusToNotBe(["Pending", "Running"]);

    //4. Assert steps were generated
    await qualiti.testDetails.stepsTab.click()
    await expect(page.locator("[class*='common__DraggableContainer']").first()).toBeVisible();

    //5. Open Folder
    await page.goto("/test-library")
    await qualiti.testLibrary.getFolder(folderName).click();

    //6. Delete test
    await qualiti.testLibrary.deleteTest(testName);
    await page.reload()

    //7. Assert test was deleted
    await expect(page.getByText(testName)).not.toBeVisible();
});

test('user can create a manual test and add steps', async ({ page, qualiti }) => {
    const testName = 'Example Test ' + generateUniqueString()
    const desc = 'Example test description'

    await qualiti.sidenav.testLibraryLink.click();
    await qualiti.testLibrary.createManualTest({
        name: testName,
        desc: desc,
        folder: 'Buzz',
    })

    await expect(page.getByTestId('tab-0')).toBeVisible();
    await expect(page.getByText('Loading steps...')).not.toBeVisible();

    //1. Add two steps and verify they were created
    await page.getByTestId('add-step-button').click();
    await qualiti.testDetails.fillStep('Step 1: Test action', 'Assertion');

    await page.getByTestId('add-step-button').click();
    await expect(page.getByTestId('step-header-0')).toContainText('Step 1: Test action');
    await qualiti.testDetails.fillStep('Step 2: Verify result', 'Assertion');

    await page.getByTestId('save-steps-button').click();

    // Delete the test
    await page.goto('/test-library');
    await qualiti.testLibrary.deleteTest(testName);
    await expect(page.getByTestId('test-case-link').filter({ hasText: testName })).not.toBeVisible();
});

test('user can apply failed status filter', async ({ page, qualiti }) => {
    await qualiti.sidenav.testLibraryLink.click();

    await qualiti.testLibrary.filterByFailed();
    await expect(page.getByTestId('test-case-link').first()).toBeVisible();

    const foundTests = await page.getByTestId('test-case-link').count();
    expect(foundTests).toBeGreaterThan(0);
});
