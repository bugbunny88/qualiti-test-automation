// test-plans.model.ts
export type TestPlan = {
    id: number;
    name: string;
    description: string;
    project_id: number;
    created: string;
    modified: string;
    archive: boolean;
    status: string;
    environment_id?: number;
    ci_mode?: boolean;
    is_draft?: boolean;
    tags?: string[];
    credentials?: any[];
    // Add other properties that TestPlan has
}

export type TestPlanTestCase = {
    id: number;
    test_plan_id: number;
    test_case_id: number;
    sort_order: number;
    created: string;
    modified: string;
    // Add other properties that TestPlanTestCase has
}