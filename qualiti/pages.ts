import { Page } from '@playwright/test';
import { Setup } from './pages/setup.page';
import { SideNav } from './pages/sidenav.page';
import { TestLibrary } from './pages/test-library.page';
import { UserProfilesPage } from './pages/user-profiles.page';
import { TestDetailsPage } from './pages/test-details.page';
import { Plans } from './pages/plans.page';
import { VariablesPage } from './pages/variables.page';
import { ProjectsPage } from './pages/projects.page';
import { AccountPage } from './pages/account.page';

export class Pages {
    readonly setup: Setup;
    readonly sidenav: SideNav;
    readonly testLibrary: TestLibrary;
    readonly plans: Plans;
    readonly userProfiles: UserProfilesPage;
    readonly testDetails: TestDetailsPage;
    readonly variables: VariablesPage;
    readonly projects: ProjectsPage;
    readonly account: AccountPage;

    constructor(readonly page: Page) {
        this.page = page;
        this.setup = new Setup(page);
        this.sidenav = new SideNav(page);
        this.testLibrary = new TestLibrary(page);
        this.userProfiles = new UserProfilesPage(page);
        this.testDetails = new TestDetailsPage(page);
        this.plans = new Plans(page);
        this.variables = new VariablesPage(page);
        this.projects = new ProjectsPage(page);
        this.account = new AccountPage(page);
    }
}
