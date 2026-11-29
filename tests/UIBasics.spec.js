const {test,expect} = require('@playwright/test');

test('First playwright',async ({page})=>{

    await page.goto("https://chatgpt.com/");
   console.log(await page.title());
   await expect(page).toHaveTitle("ChatGPT: Chat, Work, Create & Code with AI");

});

test('Rahulsheetsite',async ({page})=>{

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    await page.locator('#username').fill('dgdgrahulshettyacademy');

    await page.locator('#password').fill('Learning@830$3mK2');

    await page.locator('#signInBtn').click();

    console.log(await page.locator("[style*='block']").textContent());

   await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password.");
});


test('Rahulshettydetailed',async ({page})=>{

    await page.goto('https://rahulshettyacademy.com/loginpagePractise');
const userName=page.locator('#username');
const pwd=page.locator('#password');
const signin=page.locator('#signInBtn');

await userName.fill('rahulshettyacademy');
await pwd.fill('Learning@830$3mK2');
await signin.click();

console.log(await page.locator('.card-body a').nth(0).textContent());

});

test('Dropdown',async ({page})=>{

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
const dropDown=page.locator('select.form-control');

const radioBtn=page.locator('.radiotextsty').nth(1);

await dropDown.selectOption("stud");
await radioBtn.click();
//await expect( page.locator(radioBtn)).toBeChecked();
await page.locator('#okayBtn').click();

await expect(radioBtn).toBeChecked();

await page.locator('#terms').click();

await expect(page.locator('#terms')).toBeChecked();
});

test('Childwindowsdetails',async ({browser})=>{

    const context=await browser.newContext();
const page=await context.newPage();

//const page2=await context.newPage();
const url=page.locator("[href*='documents-request']");
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await url.click();

const [newPage]=await Promise.all(

    [
        context.waitForEvent('page'),
        url.click(),
    ]
)

const newpagetext=await newPage.locator('.red').textContent();
const splitone=newpagetext.split('@');
const splittwo=splitone[1].split(" ")[0];

console.log(splittwo);

await page.locator('#username').fill(splittwo);
console.log(await page.locator('#username').inputValue());
});