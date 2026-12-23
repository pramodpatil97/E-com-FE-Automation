import{test,expect} from '@playwright/test'
import { dashboardPage } from '../pages/dashboardPage'
import {loginPage} from '../pages/loginPage' 
import { cartPage } from '../pages/cartPage'
import data from '../testData/dashboardPage.json'
import { checkoutPage } from '../pages/checkoutPage'

let lp : loginPage
let dp: dashboardPage
let cp : cartPage
let ck: checkoutPage
test.beforeEach(async({page})=>{
    lp = new loginPage(page)
    dp = new dashboardPage(page)
    cp = new cartPage(page)
    ck = new checkoutPage(page)
   await lp.navigateToUrl(data.url)
   await lp.loginIntoApplication(data.email,data.pass)
   await expect(lp.loginPageValidate).toBeVisible()
})

test("Verify checkout product functionality",async({page})=>{
    await dp.searchProduct(data.productName,' Add To cart')
    await expect(dp.addToCartMessage).toBeVisible()
    await dp.navigateToCart()
    await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)
    await cp.navigateToCheckoutPage()
    await expect(ck.paymentMethodText).toHaveText(data.paymentMethodText)
    await ck.enterShippingDetails(data.email,data.address)
    await ck.PlaceOrder()
    await expect(ck.shippingInfoMsg).toHaveText(data.shippingAddressSuccess)
    await expect(ck.thankuMsg).toHaveText(data.thankUMSG)

})
test("Verify empty shipping info error msg",async({page})=>{
    await dp.searchProduct(data.productName,' Add To cart')
    await expect(dp.addToCartMessage).toBeVisible()
    await dp.navigateToCart()
    await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)
    await cp.navigateToCheckoutPage()
    await expect(ck.paymentMethodText).toHaveText(data.paymentMethodText)
    await ck.emptyShippingDetails(data.MTusername,data.MTuserAddress)
    await ck.PlaceOrder()
    await expect(ck.shippingInfoMsg).toHaveText(data.shippingAddressError)
})

