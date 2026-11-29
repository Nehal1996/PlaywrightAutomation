const {test,expect}=require ('@playwright/test');
//const { asyncWrapProviders } = require('node:async_hooks');

test('Assign1',async ({page})=>
{
    const username=page.locator('#email');
    const pwd=page.locator('#password');
    const loginBtn=page.locator('#login-btn');
    await page.goto('https://eventhub.rahulshettyacademy.com');
await username.fill('dummy10@gmail.com');
await pwd.fill('Admin123');
await loginBtn.isVisible();
await loginBtn.click();
await page.waitForLoadState('networkidle');
await expect(page.locator('text=Browse Events →').isVisible());

await page.getByRole('link',{name:'Browse Events →'}).click();
const newEvent=page.locator('[href*="/admin/events"]');
await newEvent.click();

await page.locator('#event-title-input').fill("YoyoEvent");

})




