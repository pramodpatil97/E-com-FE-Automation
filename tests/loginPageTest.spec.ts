// username =pramod@gmail.com
// password =pramod

import{test,expect} from '@playwright/test'
import { loginPage } from '../pages/loginPage' // we have given export at login Page made them available to loginpage test
import data from '../testData/loginPage.json'

// hardcoded data for test
const url = "https://rahulshettyacademy.com/client/#/auth/login"
let email = 'pramod@gmail.com'
let pass = 'pramod'
let errorMsg = 'Incorrect email or password'
let InvalidPassword = 'pramodfg'

 let lp : loginPage //reference of login page
// apply hooks concept
 test.beforeEach(async({page})=>{
    lp = new loginPage(page) // created the object of the class
    await lp.navigateToUrl(url)
})
// test method
test('valid login',async()=>{
// we need to create the object of the page class
// const lp = new loginPage(page) -- moved in before each
// await lp.navigateToUrl(url) -- moved in before each
await lp.loginIntoApplication(data.email,data.pass)
await expect(lp.loginPageValidate).toBeVisible()
})
test('Invalid login',async()=>{
// we need to create the object of the page class
// const lp = new loginPage(page) --moved in before each
// await lp.navigateToUrl(url) --moved in before each
await lp.loginIntoApplication(data.email,data.InvalidPassword)
await expect(lp.errorMessage).toBeVisible()

})
