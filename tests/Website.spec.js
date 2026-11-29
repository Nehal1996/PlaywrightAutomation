const {test, expect}=require('@playwright/test');

test.describe.configure({mode:'parallel'});
test('Website',async ({page})=>{
const username=page.locator('#userEmail');
const pwd=page.locator('#userPassword');
const loginBtn=page.locator("[value='Login']");

const myProduct='ZARA COAT 3';
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

await username.fill('dummywebsite12@rahulshetty.com');
await pwd.fill('Admin123');
await loginBtn.click();

await page.waitForLoadState('networkidle');
const array1=await page.locator(".card-body b").allTextContents();
console.log(array1); 

const count=await page.locator('.card').count();
for(let i=0;i<count;++i){
    const product=await page.locator('.card-body').nth(i).locator('b').textContent();
console.log(product);

if(await product===myProduct){
    const btnClick=page.locator('.card-body').nth(i).locator('text=Add To Cart');
   await btnClick.click();
}
}
})


test('Web @You',async ({page})=>{

const userN=page.locator('#userEmail');
const passW=page.locator('#userPassword');
const loginBtn=page.locator('#login');
const myProd="ZARA COAT 3";
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await userN.fill('dummywebsite12@rahulshetty.com');
    await passW.fill('Admin123');
    await loginBtn.click();
    const allprod=page.locator('.card-body');
    await page.waitForLoadState('networkidle');

    
    const arr=await page.locator('.card-body b').allTextContents();
    
        console.log(arr);
        const count=await page.locator('.card-body b').count();
        console.log(count);

        for(let i=0;i<count;i++){
            if(await allprod.nth(i).locator('b').textContent()==myProd){

                await allprod.nth(i).locator('text=Add To Cart').click();
                console.log("addedyouwon");
                break;
            }

        }

        const cartBtn=page.locator("[routerlink*='cart']");
        
await cartBtn.click();
await expect(page.locator(".cartSection h3").first()).toBeVisible();
const bool=await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
expect(bool).toBeTruthy();

const checOut=page.locator("text=Checkout");
await checOut.click();

const dynamicdrop=page.locator('[placeholder*="Country"]');

await dynamicdrop.pressSequentially('ind');
const optionofcountry=page.locator('.ta-results');
await optionofcountry.waitFor();
const countall=await optionofcountry.locator('button').count();
for(let i=0;i<countall;++i){
const abc=await optionofcountry.locator('button').nth(i).textContent();

if(abc===' India'){
    await optionofcountry.locator('button').nth(i).click();
    break;
}
}

const btnPlaceholder=page.locator('text=Place Order');
await btnPlaceholder.click();

const thankmsg=" Thankyou for the order. ";
await expect(page.locator('.hero-primary')).toHaveText(thankmsg);

const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log(orderId);

const orderHistorypage1=page.locator('button[routerlink*="myorders"]');
await orderHistorypage1.click();

await page.locator('tbody').first().waitFor();

const rows=await page.locator('tbody tr');

const count32=await rows.count();

for(let j=0;j<count32;++j){
    const match=await rows.nth(j).locator('th').textContent();

    if(orderId.includes(match)){
    await rows.nth(j).locator('button').first().click();
break;
    }}
})
