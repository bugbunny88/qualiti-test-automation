import { expect, Page } from '@playwright/test';

export class ProjectsPage {
    constructor(readonly page: Page) { }

    async createProject(projectName: string) {
        await this.page.getByTestId('add-new-project-btn').click();
        await this.page.getByTestId('project-name').fill(projectName);
        await this.page.getByTestId('docs-url').fill('https://docs.qualiti.ai/')
        await this.page.getByTestId('save-btn').click();

    }

    async deleteProject(projectName: string) {
        await this.page.getByTestId('delete-btn').click();
        await this.page.getByTestId('confirm-btn').click();
    }
}