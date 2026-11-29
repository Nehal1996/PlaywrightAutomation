class LoginPage{

    
constructor(page){
    this.page=page;
    this.username=page.locator('#userEmail');
    this.pwd=page.locator('#userPassword');
    this.loginBtn=page.locator("[value='Login']");
}

async goTo(){
     await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');

}

async validlogin(username,pwd){

    await this.username.fill(username);
await this.pwd.fill(pwd);
await this.loginBtn.click();

}
}

module.exports={LoginPage};