import { Page } from '@playwright/test'

export class AccountPage {
  // Navigation elements
  get accountButton() {
    return this.page.getByTestId('account-button')
  }

  get accountMenuItem() {
    return this.page.getByTestId('menu-item-0')
  }

  // Team tab elements
  get inviteNewButton() {
    return this.page.getByRole('button', { name: 'Invite new' })
  }

  get teamMemberRows() {
    return this.page.locator('[class*="TableRow"]').filter({ hasText: '@' })
  }

  // Password elements
  get resetPasswordButton() {
    return this.page.getByRole('button', { name: 'Reset password' })
  }

  // MCP API Keys elements
  get createKeyButton() {
    return this.page.getByRole('button', { name: 'Create Key' })
  }

  get mcpApiKeyRows() {
    return this.page.locator('[data-testid^="delete-token"]').locator('..').locator('..')
  }

  constructor(readonly page: Page) {}

  async navigateToAccount() {
    await this.accountButton.click()
    await this.accountMenuItem.click()
  }

  async switchToPersonalTab() {
    await this.page.getByTestId('tab-0').click()
  }

  async switchToTeamTab() {
    await this.page.getByTestId('tab-1').click()
  }
}
