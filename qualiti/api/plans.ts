import { APIRequestContext } from "playwright";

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

export type DeleteTestPlanInput = {
    project_id: number
    plan_id: number
}

export type Plan = {
    id: number
    project_id: number
    name: string
    is_enabled: boolean
    super_use_only: boolean
    last_run: any
    archive: boolean
    group_type: string
    description: string
    build: string
    is_favorite: boolean
    environment_id: string | number
    credential_id: string | number
    browsers: string[]
    profile_id: number
}

export async function createPlan(api: APIRequestContext, token: string, input: CreateTestPlanInput) {
    const { project_id, ...payload } = input;
    const response = await api.post('/-/test-plans', {
        headers: {
            'Authorization': `Bearer ${token}`,
            'X-Qualiti-Project': project_id.toString()
        },
        data: {
            ...payload
        }
    })

    if (!response.ok()) {
        throw Error(`Error creating a plan: ${response.status()}:${response.statusText()}`)
    }

    return await response.json() as Plan
}

export async function deletePlan(api: APIRequestContext, token: string, input: DeleteTestPlanInput): Promise<boolean> {
    const response = await api.delete(`/-/test-plans/${input.plan_id}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
            'X-Qualiti-Project': input.project_id.toString()
        },
    })

    if (!response.ok()) {
        throw Error(`Error deleting a plan: ${response.status()}:${response.statusText()}`)
    }

    return await response.json()
}
