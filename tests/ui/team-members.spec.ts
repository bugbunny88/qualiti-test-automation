import { AcceptInvitePayload, SendInvitePayload } from '../../qualiti/api/team-members.service';
import { createTeamMember } from '../../qualiti/api/team-members.service';
import { generateUniqueEmail, generateUniqueString } from '../../qualiti/utils';
import { test, expect } from '../fixtures';

test(`owner can update a member's role from USER to ADMIN`, async ({ api, tokens, qualiti }) => {
    const sendInvitePayload: SendInvitePayload = {
        email: generateUniqueEmail(),
        project_id: 3381,
        company_id: 773,
        is_applied: false,
        invite_code: null,
        invite_sent: false,
        last_email_sent: null,
        role: "User"
    };

    const acceptInvitePayload: AcceptInvitePayload = {
        email: sendInvitePayload.email,
        password: "Tester1!",
        name: `Kid Cudi ${generateUniqueString()}`,
        invite_code: "", // will be set in createTeamMember
        role: "User",
    };

    await createTeamMember(api, tokens.accessToken, sendInvitePayload, acceptInvitePayload);

    // Go to TEAM tab
    await qualiti.page.goto("/account")
    await qualiti.page.getByTestId("tab-1").click(); // click TEAM tab

    // Update the user's role to Admin
    const row = qualiti.page.locator("[class*='TableRow']").filter({ hasText: acceptInvitePayload.email })
    await row.getByTestId("role-dropdown-indicator").click();
    await qualiti.page.getByRole('option', { name: 'Admin' }).click();
    await expect(row.getByTestId("role-dropdown")).toHaveText("Admin");

    // Delete the user
    await row.locator("[data-testid*='delete-btn']").click()
    await qualiti.page.getByTestId('confirm-btn').click()
    await expect(row).not.toBeVisible();
});

test('user can access team member invitation functionality', async ({ page, qualiti }) => {
    // Navigate to account page and switch to Team tab
    await page.goto("/account");
    await page.getByTestId("tab-1").click();

    // Verify team members section is visible
    await expect(page.getByText('Team Members')).toBeVisible();

    // Click the invite button to open invitation flow
    await expect(page.getByRole('button', { name: 'Invite new' })).toBeVisible();
    await page.getByRole('button', { name: 'Invite new' }).click();

    // Wait for and verify the invite modal appears
    // Note: We're testing the UI opens, not actually sending invites
    await expect(page.getByTestId('modal')).toBeVisible({ timeout: 10000 });

    // Verify the email field is present in the invite form
    await expect(page.getByTestId('email-label')).toBeVisible();

    // Close the modal (press Escape or look for close button)
    await page.keyboard.press('Escape');
});
