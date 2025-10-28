import { test, expect } from '../fixtures';
import { createPlan, deletePlan } from '../../qualiti/api/plans';

test('user can create a plan on the test library', async ({ api, tokens }) => {
    // 1. create a plan
    const payload = {
        name: "Test Plan",
        description: "this is a test plan",
        userProfile: 11,
        schedules: [],
        triggers: {
            "ci": false,
            "schedule": false
        },
        browsers: ["Chrome"],
        project_id: 3381
    }

    const plan = await createPlan(api, tokens.accessToken, payload)
    expect(plan.name).toEqual('Test Plan')

    // 2. delete the plan
    const deleted = await deletePlan(api, tokens.accessToken, {
        plan_id: plan.id,
        project_id: 3381
    })
    expect(deleted).toBe(true)
})
