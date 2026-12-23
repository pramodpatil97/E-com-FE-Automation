import{test,expect} from '@playwright/test'
import { loginPage } from '../pages/loginPage'
import data from '../testData/loginPage.json'

 let lp : loginPage
// apply hooks concept
 test.beforeEach(async({page})=>{
    lp = new loginPage(page) // created the object of the class
    await lp.navigateToUrl(data.url)
})
// test method
test('valid login',async()=>{
await lp.loginIntoApplication(data.email, data.pass)
await expect(lp.loginPageValidate).toBeVisible()
})

test('Invalid login',async()=>{
await lp.loginIntoApplication(data.email,data.InvalidPassword)
await expect(lp.errorMessage).toBeVisible()

})
