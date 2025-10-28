import { generateUniqueString } from '../../qualiti/utils';
import { test, expect } from '../fixtures';

test.skip("Create and Delete a Project", async ({ page, qualiti }) => {
    const projectName = `Beta Project: ${generateUniqueString()}`

    await qualiti.sidenav.projectsLink.click();
    await qualiti.projects.createProject(projectName);
    await page.reload();

    await expect(page.getByText(projectName)).toBeVisible();
    await page.getByText(projectName).click();

    await qualiti.projects.deleteProject(projectName);

    await page.waitForTimeout(1000);
    await expect(page.getByText(projectName)).not.toBeVisible();
});