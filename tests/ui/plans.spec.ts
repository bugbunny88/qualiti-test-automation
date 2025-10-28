import { test, expect } from '../fixtures';
import { generateUniqueString } from '../../qualiti/utils';

test("Create and Delete a Plan", async ({ page, qualiti }) => {
    const planName = `Beta Plan: ${generateUniqueString()}`

    await qualiti.sidenav.plansLink.click();
    await expect(page).toHaveURL(/.*\/plans$/)

    await qualiti.plans.createPlan(planName);
    await qualiti.plans.addTestWithStepsToPlan();
    await qualiti.plans.runPlan();

    await page.getByTestId('plan-updated-notification-dismiss-btn').click();
    await expect(page.getByText('Your plan has been updated')).not.toBeVisible();

    await qualiti.plans.deletePlan(planName);

    // Verify the plan is removed from the list (check the plan list item, not heading)
    await expect(page.locator('div').filter({ hasText: planName }).first()).not.toBeVisible();
});
