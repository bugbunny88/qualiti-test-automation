import { APIRequestContext } from "playwright";
import { Folder, Test } from "../models";

export type CreateFolderInput = {
    project_id: number
    name: string
    description: string
    starting_urls: string[]
    test_case_ids: any[],
    profile_id: number
    // profile_id: string
}

export type CreateTestInput = {
    project_id: number,
    test_group_id: number,
    title: string,
    description: string
}

export type DeleteTestInput = {
    project_id: number,
    group_id: number,
    sort_direction: string,
    display_size: number,
    page: number,
}

export async function createFolder(api: APIRequestContext, token: string, input: CreateFolderInput): Promise<Folder> {
    const response = await api.post("/-/test-library/group", {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        data: { ...input }
    });

    if (!response.ok()) {
        throw new Error(`Failed to create folder: ${response.status()}:${response.statusText()}`);
    }

    const folder = await response.json();
    return folder as Folder
}

export async function createTest(api: APIRequestContext, token: string, input: CreateTestInput): Promise<Test> {
    const response = await api.post("/-/ltg-client/add-test/", {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        data: { ...input }
    });

    if (!response.ok()) {
        throw new Error(`Failed to create test: ${response.status()}:${response.statusText()}`);
    }

    const test = await response.json();
    return test as Test
}

export async function deleteTest(api: APIRequestContext, token: string, folderId: number, testId: number, deleteFromLibrary: boolean) {
    return await api.delete(`/-/test-library/tests/${folderId}?test_ids=${testId}&deleteFromLibrary=${deleteFromLibrary}`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
}

export async function deleteFolder(api: APIRequestContext, token: string, folderId: number) {
    return await api.delete(`/-/test-library/group/${folderId}?delete_tests=true`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
} 