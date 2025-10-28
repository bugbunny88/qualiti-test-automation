import { Page } from '@playwright/test';

export class Setup {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Navigation tabs
    readonly environmentsTab = () => this.page.locator('a[href="/setup/environments"]');
    readonly credentialsTab = () => this.page.locator('a[href="/setup/credentials"]');
    readonly projectLoginsTab = () => this.page.locator('a[href="/setup/project-logins"]');
    readonly aiContextTab = () => this.page.locator('a[href="/setup/ai-context"]');
    readonly integrationsTab = () => this.page.locator('a[href="/setup/integrations"]');
}
