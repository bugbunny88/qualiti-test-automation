import { test, expect } from '../fixtures';
import { createFolder, createTest, deleteTest, deleteFolder } from '../../qualiti/api/test-library';
import { generateUniqueString } from '../../qualiti/utils';


test("create and delete a folder manually with a test", async ({ api, tokens }) => {
    const input = {
        project_id: 3381, // dkidman+5@qualiti.ai
        name: `Buzz: ${generateUniqueString()}`,
        description: "testing",
        starting_urls: ["https://orange.qualiti-staging.com"],
        test_case_ids: [],
        profile_id: 11 // Orange Admin
    }

    const folder = await createFolder(api, tokens.accessToken, input);
    expect(folder).toBeDefined();

    const test = await createTest(api, tokens.accessToken, {
        project_id: 3381,
        test_group_id: folder.id,
        title: `Example Test: ${generateUniqueString()}`,
        description: "this is an example test"
    });
    expect(test).toBeDefined();

    const deleteResponse = await deleteTest(api, tokens.accessToken, folder.id, test.id, true);
    expect(deleteResponse.status()).toBe(200);

    const deleteFolderResponse = await deleteFolder(api, tokens.accessToken, folder.id);
    expect(deleteFolderResponse.status()).toBe(200);
});
