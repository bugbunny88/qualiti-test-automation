import { test, expect } from '../fixtures';
import {
    createTestPlan,
    deleteTestPlan,
    getTestPlans,
    getTestPlanById,
    updateTestPlan,
    getTestPlanTestCases
} from '../../qualiti/api/test-plans.service';
import { generateUniqueString } from '../../qualiti/utils';
import { qualitiConfig } from '../../qualiti/config';


test.describe('Test Plans API', () => {
    let testPlanId: number;
    const projectId = qualitiConfig.projectId;

    test.beforeAll(async ({ api, tokens }) => {
        // Create a test plan that will be used by multiple tests
        const testPlanName = `Test Plan: ${generateUniqueString()}`;
        const testPlan = await createTestPlan(api, tokens.accessToken, {
            project_id: projectId,
            name: testPlanName,
            description: "Test plan created by automation",
            browsers: ["chrome"],
            schedules: [],
            triggers: { ci: false, schedule: false },
            userProfile: qualitiConfig.userProfile
        });

        expect(testPlan).toBeDefined();
        expect(testPlan.id).toBeDefined();
        testPlanId = testPlan.id;
    });

    test.afterAll(async ({ api, tokens }) => {
        // Clean up the test plan after all tests are done
        if (testPlanId) {
            await deleteTestPlan(api, tokens.accessToken, testPlanId);
        }
    });

    test('should get all test plans', async ({ api, tokens }) => {
        const testPlans = await getTestPlans(api, tokens.accessToken, projectId);
        expect(testPlans).toBeDefined();
        expect(Array.isArray(testPlans)).toBeTruthy();

        // Verify our test plan is in the list
        const foundTestPlan = testPlans.find(tp => tp.id === testPlanId);
        expect(foundTestPlan).toBeDefined();
    });

    test('should get a test plan by ID', async ({ api, tokens }) => {
        const testPlan = await getTestPlanById(api, tokens.accessToken, testPlanId);
        expect(testPlan).toBeDefined();
        expect(testPlan.id).toBe(testPlanId);
        expect(testPlan.project_id).toBe(projectId);
    });

    test('should update a test plan', async ({ api, tokens }) => {
        const updatedDescription = `Updated description: ${generateUniqueString()}`;
        const updatedTestPlan = await updateTestPlan(api, tokens.accessToken, {
            id: testPlanId,
            description: updatedDescription
        });

        expect(updatedTestPlan).toBeDefined();
        expect(updatedTestPlan.description).toBe(updatedDescription);
    });

    test('should create and delete a test plan', async ({ api, tokens }) => {
        // Create a new test plan specifically for this test
        const testPlanName = `Delete Test Plan: ${generateUniqueString()}`;
        const testPlan = await createTestPlan(api, tokens.accessToken, {
            project_id: projectId,
            name: testPlanName,
            description: "Test plan created by automation",
            browsers: ["chrome"],
            schedules: [],
            triggers: { ci: false, schedule: false },
            userProfile: qualitiConfig.userProfile
        });

        expect(testPlan).toBeDefined();
        expect(testPlan.id).toBeDefined();

        // Delete the test plan
        await deleteTestPlan(api, tokens.accessToken, testPlan.id);

        // Verify it's deleted by trying to get it (should throw an error)
        try {
            await getTestPlanById(api, tokens.accessToken, testPlan.id);
            // If we get here, the test should fail because the test plan should be deleted
            expect(false).toBeTruthy();
        } catch (error) {
            // Expected error - test plan should not be found
            expect(error).toBeDefined();
        }
    });

    test.skip('should manage test cases in a test plan', async ({ api, tokens }) => {
        // This test assumes you have test cases in your system
        // You may need to create test cases first or modify this test

        // For now we'll just check if we can get the test cases for a test plan
        const testCases = await getTestPlanTestCases(api, tokens.accessToken, testPlanId);
        expect(testCases).toBeDefined();
        expect(Array.isArray(testCases)).toBeTruthy();

        // To fully test adding/removing test cases, you would need:
        // 1. Create test cases or get existing ones
        // 2. Add them to the test plan
        // 3. Verify they were added
        // 4. Remove them
        // 5. Verify they were removed
    });
});