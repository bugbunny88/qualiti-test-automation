import { test, expect } from '../fixtures';
import { createAuthToken } from '../../qualiti/api/auth';
import { qualitiConfig } from '../../qualiti/config';


test('auth a user to get a token', async ({ api }) => {
    const { email, password } = qualitiConfig;
    const tokens = await createAuthToken(api, email, password);
    expect(tokens.accessToken).toBeDefined();
    expect(tokens.refreshToken).toBeDefined();
})
