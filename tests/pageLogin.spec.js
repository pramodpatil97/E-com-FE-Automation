// username =pramod@gmail.com
// password =pramod

import{test,expect} from '@playwright/test'
import { pageLogin } from '../pages/pageLogin' // we have given export at login Page made them available to loginpage test

// hardcoded data for test
const url = "https://rahulshettyacademy.com/client/#/auth/login"
let email = 'pramod@gmail.com'
let pass = 'pramod'
let errorMsg = 'Incorrect email or password'
let InvalidPassword = 'pramodfg'

 let lp;
// apply hooks concept
 test.beforeEach(async({page})=>{
    lp = new pageLogin(page) // created the object of the class
    await lp.navigateToUrl(url)
})
// test method
test('valid login',async()=>{
// we need to create the object of the page class
// const lp = new loginPage(page) -- moved in before each
// await lp.navigateToUrl(url) -- moved in before each
await lp.loginIntoApplication(email,pass)
await expect(lp.loginPageValidate).toBeVisible()
})
test('Invalid login',async()=>{
// we need to create the object of the page class
// const lp = new loginPage(page) --moved in before each
// await lp.navigateToUrl(url) --moved in before each
await lp.loginIntoApplication(email,InvalidPassword)
await expect(lp.errorMessage).toBeVisible()

})
