import { test, expect } from '@playwright/test'

test('Deve ter exibir o título na aba do navegador', async ({ page }) => {
  await page.goto('http://localhost:3000/')

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle("Lunar Pass — Passagens para a Lua")
})

test('Deve ter exibir o slogan na página', async ({ page }) => {
  await page.goto('http://localhost:3000/')

  
  const slogan= page.getByRole('heading', { name: 'Sua viagem para a Lua começa aqui.' })

  await expect(slogan).toBeVisible()
})
