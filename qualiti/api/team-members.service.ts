import { APIRequestContext } from "playwright";


export type SendInvitePayload = {
    email: string
    project_id: number
    company_id: number
    is_applied: boolean
    invite_code: string | null
    invite_sent: boolean
    last_email_sent: string | null
    role: string
}

export type AcceptInvitePayload = {
    email: string
    password: string
    name: string
    invite_code: string
    role: string
}

export async function sendInvite(api: APIRequestContext, token: string, payload: SendInvitePayload) {
    const sendInviteResponse = await api.post("/-/user-invites", {
        data: payload,
        headers: { Authorization: `Bearer ${token}` },
    });

    if (!sendInviteResponse.ok()) {
        throw new Error(`Failed to send invite: ${sendInviteResponse.status()}:${sendInviteResponse.statusText()}`);
    }

    const sendInviteJson = await sendInviteResponse.json();
    return sendInviteJson;
}


export async function acceptInvite(api: APIRequestContext, token: string, payload: AcceptInvitePayload) {
    const acceptInviteResponse = await api.post("/-/users", {
        data: payload,
        headers: { Authorization: `Bearer ${token}` },
    });

    if (!acceptInviteResponse.ok()) {
        throw new Error(`Failed to accept invite: ${acceptInviteResponse.status()}:${acceptInviteResponse.statusText()}`);
    }

    const acceptInviteJson = await acceptInviteResponse.json();
    return acceptInviteJson;
}

export async function deleteUser(api: APIRequestContext, token: string, userId: number) {
    const deleteUserResponse = await api.delete(`/-/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });

    return deleteUserResponse;
}


/**
 * Updates the current project for a user
 * @param api - The Playwright API request context
 * @param token - The authentication token
 * @param userId - The ID of the user to update
 * @param projectId - The ID of the project to set as current
 * @returns The response from the API
 */
export async function updateUserProject(api: APIRequestContext, token: string, userId: string | number, projectId: number) {
    const response = await api.put(`/-/users/${userId}`, {
        data: { project_id: projectId },
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
    });

    if (!response.ok()) {
        throw new Error(`Failed to update user project: ${response.status()} ${response.statusText()}`);
    }

    return response.json();
}

///

export async function createTeamMember(api: APIRequestContext, accessToken: string, sendInvitePayload: SendInvitePayload, acceptInvitePayload: AcceptInvitePayload) {
    // Send invite
    const sendInviteJson = await sendInvite(api, accessToken, sendInvitePayload);

    // Update acceptInvitePayload with the invite_code from the sendInviteJson response
    acceptInvitePayload.invite_code = sendInviteJson.invite_code;

    // Accept invite request
    const acceptInviteJson = await acceptInvite(api, accessToken, acceptInvitePayload);
    return { inviteSent: sendInviteJson, inviteAccepted: acceptInviteJson };
}
