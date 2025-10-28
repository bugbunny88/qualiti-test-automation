import { test, expect } from "../fixtures";
import { generateUniqueEmail } from "../../qualiti/utils";
import { qualitiConfig } from "../../qualiti/config";
import { acceptInvite, deleteUser, sendInvite, SendInvitePayload, updateUserProject } from "../../qualiti/api/team-members.service";


const userRoles = ["Member", "Admin", "Owner"];

// Team invite tests are skipped by default to avoid credit limit issues
// To run these tests, remove .skip from the test definition
for (const role of userRoles) {
  test(`Owner can invite team ${role.toLowerCase()}`, async ({ api, tokens }) => {
    const payload: SendInvitePayload = {
      email: generateUniqueEmail(),
      project_id: 3381,
      company_id: 773,
      is_applied: false,
      invite_code: null,
      invite_sent: false,
      last_email_sent: null,
      role
    };

    // 1. Send invite
    const sendInviteJson = await sendInvite(api, tokens.accessToken, payload);
    expect(sendInviteJson.invite_code).toBeDefined();
    expect(sendInviteJson.email).toEqual(payload.email);

    // 2. Set the variables for the accept invite payload
    const acceptInvitePayload = {
      email: payload.email,
      password: "Tester1!",
      name: "Denise Kidman",
      invite_code: sendInviteJson.invite_code,
      role: "User",
    };

    // 3. Accept invite request
    const acceptInviteJson = await acceptInvite(api, tokens.accessToken, acceptInvitePayload);
    expect(acceptInviteJson.role).toBe(role);

    // 4. Delete the user
    const deleteResponse = await deleteUser(api, tokens.accessToken, acceptInviteJson.id);
    expect(deleteResponse.status()).toBe(204);
  });
}

test('update user project', async ({ api, tokens }) => {
  const updated = await updateUserProject(api, tokens.accessToken, qualitiConfig.userId, qualitiConfig.projectId)
  expect(updated.project_id).toBe(qualitiConfig.projectId)
})
