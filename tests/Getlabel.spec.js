const {test, expect}=require ('@playwright/test');

test('Getlabel',async ({page})=>{

    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByLabel('Employed').click();
    await page.getByPlaceholder('Password').fill('abc');
    await page.getByRole('button',{name:'Submit'}).click();
    await page.getByText('Success! The Form has been submitted successfully!.').isVisible();
await expect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible({timeout:10000});
})

test('Screenshot',async ({page})=>{

    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.screenshot({path:"screenshot.png"});
    await page.locator('[value="Submit"]').screenshot({path:'detailed.png'});
    
})

test('@You Screenshot2',async ({page})=>{

    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.waitForLoadState('networkidle');
   await expect(page).toHaveScreenshot('screenshot.png');
})
