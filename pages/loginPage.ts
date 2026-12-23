//locators and page actions method will here
import { Locator,Page } from "@playwright/test";
export class loginPage{
    //class>>properties>>constructor(parametarized)>>method
    //properties are email,password and button
    //page properties will be common on all pages
    page: Page
    email: Locator
    password: Locator
    loginbutton: Locator
    loginPageValidate: Locator
    errorMessage: Locator

constructor(page:Page){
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
async navigateToUrl(url:string){
    await this.page.goto(url)
}
async loginIntoApplication(username:string, password:string){
    await this.email.fill(username)
    await this.password.fill(password)
    await this.loginbutton.click()
}


}   