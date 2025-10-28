import { APIRequestContext } from "playwright";

/**
 * Updates the default project for a company
 * @param api - The Playwright API request context
 * @param token - The authentication token
 * @param companyId - The ID of the company to update
 * @param projectId - The ID of the project to set as default
 * @returns The response from the API
 */
export async function updateCompanyDefaultProject(api: APIRequestContext, token: string, companyId: number, projectId: number) {
    const response = await api.put(`/-/companies/${companyId}`, {
        data: { default_project: projectId },
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
    });

    if (!response.ok()) {
        throw new Error(`Failed to update company default project: ${response.status()} ${response.statusText()}`);
    }

    return response.json();
}
