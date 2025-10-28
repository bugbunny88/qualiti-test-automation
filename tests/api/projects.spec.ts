import { test, expect } from '../fixtures';
import {
    createProject,
    deleteProject,
    getProjects,
    getProjectById,
    updateProject,
    getProjectCredentials,
    getProjectEnvironments
} from '../../qualiti/api/projects.service';
import { generateUniqueString } from '../../qualiti/utils';
import { qualitiConfig } from '../../qualiti/config';
import { createAuthToken } from '../../qualiti/api/auth';

test.describe.skip('Create and Delete Projects API', () => {
    let projectId: number;
    const companyId = 773; // main staging account

    test.beforeAll(async ({ api, tokens }) => {
        // Create a test project 
        const projectName = `Test Project: ${generateUniqueString()}`;
        const project = await createProject(api, tokens.accessToken, {
            name: projectName,
            description: "Test project created by automation",
            company_id: companyId,
            docs_url: "",
            marketing_url: "",
            is_enabled: true
        });

        expect(project).toBeDefined();
        expect(project.id).toBeDefined();
        projectId = project.id;
    });

    test.afterAll(async ({ api, tokens }) => {
        // re-auth to delete the project
        const { email, password } = qualitiConfig;
        const reauthTokens = await createAuthToken(api, email, password)
        // Clean up the test project
        if (projectId) {
            await deleteProject(api, reauthTokens.accessToken, reauthTokens.refreshToken, projectId);
        }
    });

    test('should get all projects', async ({ api, tokens }) => {
        const projects = await getProjects(api, tokens.accessToken);
        expect(projects).toBeDefined();
        expect(Array.isArray(projects)).toBeTruthy();
    });

    test('should get a project by ID', async ({ api, tokens }) => {
        const project = await getProjectById(api, tokens.accessToken, projectId);
        expect(project).toBeDefined();
        expect(project.id).toBe(projectId);
    });

    test.skip('should update a project', async ({ api, tokens }) => {
        const updatedDescription = `Updated description: ${generateUniqueString()}`;
        const updatedProject = await updateProject(api, tokens.accessToken, {
            id: projectId,
            description: updatedDescription
        });

        expect(updatedProject).toBeDefined();
        expect(updatedProject.description).toBe(updatedDescription);
    });


    test('create, edit and delete a project', async ({ api, tokens }) => {
        const projectName = `Delete Test Project: ${generateUniqueString()}`;
        const project = await createProject(api, tokens.accessToken, {
            name: projectName,
            description: "Project to be deleted",
            company_id: companyId,
            docs_url: "",
            marketing_url: "",
            is_enabled: true
        });

        expect(project).toBeDefined();
        expect(project.id).toBeDefined();

        // Edit the project
        const updatedDescription = `Edit description: ${generateUniqueString()}`;
        const updatedProject = await updateProject(api, tokens.accessToken, {
            id: project.id,
            description: updatedDescription
        });

        expect(updatedProject).toBeDefined();
        expect(updatedProject.description).toBe(updatedDescription);

        // re-auth to delete the project
        const { email, password } = qualitiConfig;
        const reauthTokens = await createAuthToken(api, email, password)

        // Delete the project
        await deleteProject(api, reauthTokens.accessToken, reauthTokens.refreshToken, project.id);

        // Verify it's deleted by trying to get it (should throw an error)
        try {
            await getProjectById(api, tokens.accessToken, project.id);
            // If we get here, the test should fail because the project should be deleted
            expect(false).toBeTruthy();
        } catch (error) {
            // Expected error - project should not be found
            expect(error).toBeDefined();
        }
    });
});
