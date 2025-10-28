// test-plans.service.ts
import { APIRequestContext } from "playwright";
import { TestPlan, TestPlanTestCase } from "./test-plans.model";

export type CreateTestPlanInput = {
    project_id: number;
    name: string;
    description: string;
    browsers: string[];
    schedules: any[];
    triggers: {
        ci: boolean,
        schedule: boolean
    }
    userProfile: number;
}

export type UpdateTestPlanInput = {
    id: number;
    name?: string;
    description?: string;
    environment_id?: number;
    ci_mode?: boolean;
    is_draft?: boolean;
    tags?: string[];
    archive?: boolean;
}

export type GetTestPlansQueryParams = {
    project_id?: number;
    archive?: boolean;
    page?: number;
    limit?: number;
    sort_by?: string;
    sort_direction?: 'asc' | 'desc';
}

/**
 * Get all test plans
 */
export async function getTestPlans(api: APIRequestContext, token: string, projectId: number): Promise<TestPlan[]> {
    const response = await api.get(`/-/test-plans/all/${projectId}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });

    const testPlans = await response.json();

    if (!response.ok()) {
        throw new Error(`Failed to get test plans: ${response.status()}:${response.statusText()}`);
    }

    return testPlans as TestPlan[];
}

/**
 * Get a test plan by ID
 */
export async function getTestPlanById(
    api: APIRequestContext,
    token: string,
    testPlanId: number
): Promise<TestPlan> {
    const response = await api.get(`/-/test-plans/${testPlanId}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });

    const testPlan = await response.json();

    if (!response.ok()) {
        throw new Error(`Failed to get test plan: ${response.status()}:${response.statusText()}`);
    }

    return testPlan as TestPlan;
}

/**
 * Create a new test plan
 */
export async function createTestPlan(
    api: APIRequestContext,
    token: string,
    input: CreateTestPlanInput
): Promise<TestPlan> {
    const response = await api.post("/-/test-plans", {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        data: { ...input }
    });

    const testPlan = await response.json();

    if (!response.ok()) {
        throw new Error(`Failed to create test plan: ${response.status()}:${response.statusText()}\n${JSON.stringify(testPlan)}`);
    }

    return testPlan as TestPlan;
}

/**
 * Update an existing test plan
 */
export async function updateTestPlan(
    api: APIRequestContext,
    token: string,
    input: UpdateTestPlanInput
): Promise<TestPlan> {
    const response = await api.put(`/-/test-plans/${input.id}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        data: { ...input }
    });

    if (!response.ok()) {
        throw new Error(`Failed to update test plan: ${response.status()}:${response.statusText()}`);
    }

    const testPlan = await response.json();
    return testPlan as TestPlan;
}

/**
 * Delete a test plan
 */
export async function deleteTestPlan(
    api: APIRequestContext,
    token: string,
    testPlanId: number
): Promise<void> {
    const response = await api.delete(`/-/test-plans/${testPlanId}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });

    if (!response.ok()) {
        throw new Error(`Failed to delete test plan: ${response.status()}:${response.statusText()}`);
    }
}

/**
 * Add test cases to a test plan
 */
export async function addTestCasesToTestPlan(
    api: APIRequestContext,
    token: string,
    testPlanId: number,
    testCaseIds: number[]
): Promise<TestPlanTestCase[]> {
    const response = await api.post(`/-/test-plans/${testPlanId}/test-cases`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        data: { test_case_ids: testCaseIds }
    });

    if (!response.ok()) {
        throw new Error(`Failed to add test cases to test plan: ${response.status()}:${response.statusText()}`);
    }

    return await response.json();
}

/**
 * Remove test cases from a test plan
 */
export async function removeTestCasesFromTestPlan(
    api: APIRequestContext,
    token: string,
    testPlanId: number,
    testCaseIds: number[]
): Promise<void> {
    const response = await api.delete(`/-/test-plans/${testPlanId}/test-cases`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        data: { test_case_ids: testCaseIds }
    });

    if (!response.ok()) {
        throw new Error(`Failed to remove test cases from test plan: ${response.status()}:${response.statusText()}`);
    }
}

/**
 * Get test cases associated with a test plan
 */
export async function getTestPlanTestCases(
    api: APIRequestContext,
    token: string,
    testPlanId: number
): Promise<TestPlanTestCase[]> {
    const response = await api.get(`/-/test-plans/${testPlanId}/test-cases`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });

    if (!response.ok()) {
        throw new Error(`Failed to get test plan test cases: ${response.status()}:${response.statusText()}`);
    }

    return await response.json();
}

/**
 * Run a test plan
 */
export async function runTestPlan(
    api: APIRequestContext,
    token: string,
    testPlanId: number,
    environmentId?: number
): Promise<any> {
    const data: any = {};
    if (environmentId !== undefined) {
        data.environment_id = environmentId;
    }

    const response = await api.post(`/-/test-plans/${testPlanId}/run`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        data
    });

    if (!response.ok()) {
        throw new Error(`Failed to run test plan: ${response.status()}:${response.statusText()}`);
    }

    return await response.json();
}