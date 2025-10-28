import { test, expect } from '../fixtures'

test('user can create and delete MCP API Keys', async ({ page, qualiti }) => {
  await qualiti.account.navigateToAccount()
  const rows = qualiti.account.mcpApiKeyRows

  // Create a new MCP API Key
  await qualiti.account.createKeyButton.click()
  await expect(page.getByText('Key created successfully')).toBeVisible()

  // Get number of MCP API Keys after creation
  const numStartingRows = await rows.count()

  // Delete the latest MCP API Key
  await rows.last().getByRole('button').click()
  await page.getByTestId('confirm-btn').click()

  // Assert number of MCP API Keys after deletion is 1 less
  await expect.poll(async () => await rows.count(), { timeout: 10000 }).toEqual(numStartingRows - 1)
})

test('user can reset password', async ({ page, qualiti }) => {
  await qualiti.account.navigateToAccount()
  await qualiti.account.resetPasswordButton.click()
  await expect(page.getByText('Password reset email sent')).toBeVisible()
})
