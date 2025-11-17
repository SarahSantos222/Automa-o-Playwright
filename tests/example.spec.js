// @ts-check
import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => {
 await page.goto('https://automationpratice.com.br/')
})

test('login com sucesso @login', async ({ page }) => {
 
  
  const button = await page. getByRole('button', {name: 'Send Mail'})
  await button.scrollIntoViewIfNeeded()
  await button.click()


  await page.getByRole('link', { name: ' Login' }).click();
  await page.locator('#user').click();
  await page.locator('#user').fill('teste@teste.com.br');
  await page.locator('#user').press('Tab');
  await page.locator('#password').fill('123456');
  await page.getByRole('button', { name: 'login' }).click();
  await page.getByRole('button', { name: 'OK' }).click();
  await page.screenshot({ path: 'screenshot/testelogin.png' });
})


test('login com sucesso 1 @login', async ({ page }) => {
  
  
  const button = await page. getByRole('button', {name: 'Send Mail'})
  await button.scrollIntoViewIfNeeded()
  await button.click()


  await page.getByRole('link', { name: ' Login' }).click();
  await page.locator('#user').click();
  await page.locator('#user').fill('teste@teste.com.br');
  await page.locator('#user').press('Tab');
  await page.locator('#password').fill('123456');
  await page.getByRole('button', { name: 'login' }).click();
  await page.getByRole('button', { name: 'OK' }).click();
  await page.screenshot({ path: 'screenshot/testelogin.png' });
})


test('login com sucesso 2 @login', async ({ page }) => {
 
  
  const button = await page. getByRole('button', {name: 'Send Mail'})
  await button.scrollIntoViewIfNeeded()
  await button.click()


  await page.getByRole('link', { name: ' Login' }).click();
  await page.locator('#user').click();
  await page.locator('#user').fill('teste@teste.com.br');
  await page.locator('#user').press('Tab');
  await page.locator('#password').fill('123456');
  await page.getByRole('button', { name: 'login' }).click();
  await page.getByRole('button', { name: 'OK' }).click();
  await page.screenshot({ path: 'screenshot/testelogin.png' });
})

test.afterEach (async ({ page }) => {
  //seu codigo de finalização aqui
})
 