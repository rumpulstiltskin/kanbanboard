import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('loads the board with 5 columns and dummy cards', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Kanban Board' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Rename column: Backlog' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Rename column: In Progress' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Rename column: In Review' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Rename column: Done' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Rename column: Blocked' })).toBeVisible()
  await expect(page.getByText('User authentication')).toBeVisible()
  await expect(page.getByText('Dashboard redesign')).toBeVisible()
})

test('adds a card via the modal', async ({ page }) => {
  await page.getByRole('button', { name: 'Add card' }).first().click()
  await expect(page.getByRole('heading', { name: /Add card to/ })).toBeVisible()

  await page.getByPlaceholder('Card title').fill('My new task')
  await page.getByPlaceholder('Optional description').fill('Some details here')
  await page.getByTestId('modal-submit').click()

  await expect(page.getByText('My new task')).toBeVisible()
})

test('cancels the add card modal', async ({ page }) => {
  await page.getByRole('button', { name: 'Add card' }).first().click()
  await page.getByRole('button', { name: 'Cancel' }).click()
  await expect(page.getByRole('heading', { name: /Add card to/ })).not.toBeVisible()
})

test('deletes a card', async ({ page }) => {
  const card = page.locator('[aria-roledescription="sortable"]').filter({ hasText: 'User authentication' }).first()
  await expect(card).toBeVisible()
  await card.hover()
  await card.getByRole('button', { name: 'Delete card' }).click()
  await expect(page.getByText('User authentication')).not.toBeVisible()
})

test('renames a column', async ({ page }) => {
  await page.getByRole('button', { name: 'Rename column: Backlog' }).click()
  const input = page.locator('input').first()
  await input.clear()
  await input.fill('Sprint 1')
  await input.press('Enter')
  await expect(page.getByRole('button', { name: 'Rename column: Sprint 1' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Rename column: Backlog' })).not.toBeVisible()
})
