import { APIRequestContext } from "playwright";
import { CreateProjectInput, GetProjectsQueryParams, Project, UpdateProjectInput } from "./projects.model";


/**
 * Get all projects with optional filtering
 */
export async function getProjects(
    api: APIRequestContext,
    accessToken: string,
    queryParams?: GetProjectsQueryParams
): Promise<Project[]> {
    let url = "/-/projects";

    if (queryParams) {
        const params = new URLSearchParams();
        Object.entries(queryParams).forEach(([key, value]) => {
            if (value !== undefined) {
                params.append(key, value.toString());
            }
        });

        if (params.toString()) {
            url += `?${params.toString()}`;
        }
    }

    const response = await api.get(url, {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
        }
    });

    if (!response.ok()) {
        throw new Error(`Failed to get projects: ${response.status()}:${response.statusText()}`);
    }

    const projects = await response.json();
    return projects as Project[];
}

/**
 * Get a project by ID
 */
export async function getProjectById(
    api: APIRequestContext,
    accessToken: string,
    projectId: number
): Promise<Project> {
    const response = await api.get(`/-/projects/${projectId}`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
        }
    });

    if (!response.ok()) {
        throw new Error(`Failed to get project: ${response.status()}:${response.statusText()}`);
    }

    const project = await response.json();
    return project as Project;
}

/**
 * Create a new project
 */
export async function createProject(
    api: APIRequestContext,
    accessToken: string,
    input: CreateProjectInput
): Promise<Project> {
    const response = await api.post("/-/projects", {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
        },
        data: { ...input }
    });

    if (!response.ok()) {
        throw new Error(`Failed to create project: ${response.status()}:${response.statusText()}`);
    }

    const project = await response.json();
    return project as Project;
}

/**
 * Update an existing project
 */
export async function updateProject(
    api: APIRequestContext,
    accessToken: string,
    input: UpdateProjectInput
): Promise<Project> {
    const response = await api.put(`/-/projects/${input.id}`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
        },
        data: { ...input }
    });

    if (!response.ok()) {
        throw new Error(`Failed to update project: ${response.status()}:${response.statusText()}`);
    }

    const project = await response.json();
    return project as Project;
}

/**
 * Delete a project
 */
export async function deleteProject(
    api: APIRequestContext,
    accessToken: string,
    refreshToken: string,
    projectId: number
): Promise<void> {
    const response = await api.delete(`/-/projects/${projectId}`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Cookie': `refreshToken=${refreshToken}`
        }
    });

    if (!response.ok()) {
        throw new Error(`Failed to delete project: ${response.status()}:${response.statusText()}`);
    }
}

/**
 * Get project credentials
 */
export async function getProjectCredentials(
    api: APIRequestContext,
    accessToken: string,
    projectId: number
): Promise<any[]> {
    const response = await api.get(`/-/projects/${projectId}/credentials`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
        }
    });

    if (!response.ok()) {
        throw new Error(`Failed to get project credentials: ${response.status()}:${response.statusText()}`);
    }

    return await response.json();
}

/**
 * Get project environments
 */
export async function getProjectEnvironments(
    api: APIRequestContext,
    accessToken: string,
    projectId: number
): Promise<any[]> {
    const response = await api.get(`/-/projects/${projectId}/environments`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`,
        }
    });

    if (!response.ok()) {
        throw new Error(`Failed to get project environments: ${response.status()}:${response.statusText()}`);
    }

    return await response.json();
}
