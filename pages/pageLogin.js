import { Locator,Page } from "@playwright/test";
export class pageLogin{


constructor(page){
    // with constructor we pass fixer value like page it is common for all locators and methods
    //constructor in playwright framework always be the parameterized.
    //locators of all the properies need to be written inside the constructor
    //by using this keyword we call current class properties/loctaors
    this.page=page
    this.email=this.page.locator('#userEmail')
    this.password=this.page.locator('#userPassword')
    this.loginbutton=this.page.locator('#login')
    this.loginPageValidate=this.page.locator('.fa-sign-out')
    this.errorMessage=this.page.locator('#toast-container')
}

//methods/actions
async navigateToUrl(url){
    await this.page.goto(url)
}
async loginIntoApplication(username, password){
    await this.email.fill(username)
    await this.password.fill(password)
    await this.loginbutton.click()
}


}   