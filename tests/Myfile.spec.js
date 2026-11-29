const {test, expect}=require('@playwright/test');

test('MyFirst',async ({page})=>{

await page.goto("https://google.com");

console.log(await page.title());
await expect(page).toHaveTitle("Google");
});

test('Childelementfullbymyself', async ({browser})=>{

    const context=await browser.newContext();
    const page=await context.newPage();
const link=page.locator("[href*='documents-request']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");


const [newPage]=await Promise.all([
    context.waitForEvent('page'),
    link.click(),
]);


const text1=await newPage.locator('.red').textContent();
const split1=await text1.split('@');
const spli2=split1[1].split(" ")[0];
console.log(spli2);

await page.locator('#username').fill(spli2);
console.log(await page.locator('#username').inputValue());
})

test("hellowrorld",async ({page})=>{
const abc="Helloworld";
    console.log(abc);
})

test("Conditions",async ({page})=>{

const abc=true;
let i=0;
if(abc){
    console.log("Doneyouwon");
}
else{
    console.log("sry");
}
while(i<10){
    ++i;
    console.log(i);
}

/*
do{

}while(i<15)
i++;
console.log(i);*/


for(let j=0;j<18;j++){
    console.log(j);
}
})


test('Yoyo',async ({page})=>{

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
   /* await page.goto('https://www.google.com/');
    await page.goBack();
    await page.goForward();*/

    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();

    page.on('dialog',dialog => dialog.accept());
    await page.locator('#confirmbtn').click();
    await page.locator('#mousehover').hover();

})

test('Frames',async ({page})=>{

   const Frames= page.locator('#courses-iframe');
   
})

test.only('Abc',async ({page})=>{

    var ab=new Array(20,99,80,33,78);
var sum=0;
    for(let i=0;i<ab.length;i++){
sum=sum+ab[i];
    }

    console.log(sum);
})