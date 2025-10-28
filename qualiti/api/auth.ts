import { APIRequestContext } from "playwright";


export type QualitiTokens = {
    idToken: string;
    accessToken: string;
    refreshToken: string;
}


export async function createAuthToken(api: APIRequestContext, email: string, password: string) {
    const response = await api.post('/-/auth/tokens', {
        data: {
            email: email,
            password: password,
            retrieveInfo: true
        },
    });

    if (!response.ok()) {
        throw new Error(`Failed to create auth token: ${response.status()} ${response.statusText()}`);
    }

    const tokens = await response.json();
    return tokens.tokens as QualitiTokens;
}

/**
 * Refreshes an authentication token
 * @param api - The Playwright API request context
 * @param refreshToken - The refresh token to use for refreshing
 * @param userUri - The user URI
 * @returns The refreshed authentication data
 */
export async function refreshAuthToken(api: APIRequestContext, refreshToken: string, userUri: string) {
    const response = await api.post('/-/auth/refresh', {
        data: {
            refreshToken: refreshToken,
            userUri: userUri
        },
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok()) {
        throw new Error(`Failed to refresh auth token: ${response.status()} ${response.statusText()}`);
    }

    return response.json();
}
