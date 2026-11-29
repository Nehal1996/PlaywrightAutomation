const { test, expect, request } = require('@playwright/test');

test.beforeAll(async () => {

    const broContext = await request.newContext();

    const logResponse = await broContext.post(
        'https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data: {
                userEmail: "dummywebsite12@rahulshetty.com",
                userPassword: "Admin123"
            }
        }
    );

    console.log('Status:', logResponse.status());

    const responsegenerated = await logResponse.json();

    expect(logResponse.ok()).toBeTruthy();

    const tokenvalue = responsegenerated.token;
    console.log(tokenvalue);

    await broContext.dispose();
});

test('Abc', async ({ page }) => {

});