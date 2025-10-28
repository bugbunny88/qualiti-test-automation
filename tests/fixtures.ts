import { test as base, expect } from '@playwright/test';
import { APIRequestContext } from '@playwright/test';
import { Pages } from './../qualiti/pages';
import { qualitiConfig } from './../qualiti/config';
import { createAuthToken, QualitiTokens } from '../qualiti/api/auth';


export type QualitiFixtures = {
    qualiti: Pages
    api: APIRequestContext
    tokens: QualitiTokens
}


export const test = base.extend<QualitiFixtures>({
    qualiti: async ({ page }, use) => {
        // 1. goto page
        await page.goto('/');

        // 2. login
        await page.getByTestId('email').fill(qualitiConfig.email);
        await page.getByTestId('password').fill(qualitiConfig.password);
        await page.getByRole('button', { name: 'Log in' }).click();
        await expect(page).toHaveURL('/test-library');
        await use(new Pages(page));
    },
    api: async ({ playwright }, use) => {
        const context = await playwright.request.newContext({
            baseURL: qualitiConfig.apiBaseUrl,
            extraHTTPHeaders: {
                'Content-Type': 'application/json',
            },
        })
        console.log('qualiti config', qualitiConfig);
        await use(context)
        await context.dispose()
    },
    tokens: async ({ api }, use) => {
        const { email, password } = qualitiConfig;
        const tokens = await createAuthToken(api, email, password);
        await use(tokens);
    },
});

export { expect } from '@playwright/test';
