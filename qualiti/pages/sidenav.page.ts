import { Page } from '@playwright/test';

export class SideNav {
    // Main Navigation Links
    get projectsLink() { return this.page.getByTestId('nav-link-projects') }
    get testLibraryLink() { return this.page.getByTestId('nav-link-test-library') }
    get plansLink() { return this.page.getByTestId('nav-link-plans') }
    get variablesLink() { return this.page.getByTestId('nav-link-variables') }
    get userProfilesLink() { return this.page.getByTestId('nav-link-user-profiles') }
    get collapseButton() { return this.page.getByTestId('nav-item-collapse-navigation').getByRole('img') }

    // Top Navigation Links
    get guidesLink() { return this.page.getByTestId('nav-item-guides').locator('path') }
    get contactButton() { return this.page.getByTestId('nav-item-contact').locator('path') }
    get accountButton() { return this.page.getByTitle('Account') }

    constructor(readonly page: Page) { }
}
