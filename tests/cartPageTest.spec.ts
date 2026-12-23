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

test("Verify empty cart",async({page})=>{
    await dp.navigateToCart()
    await expect(cp.emptyCart).toBeVisible()
})

test("Verify cart page is visible",async({page})=>{
   await dp.navigateToCart()
   await expect(cp.mycart).toBeVisible()
})

test('Verify add to cart and place buy order',async({page})=>{
    await dp.searchProduct(data.productName,' Add To cart')
    await expect(dp.addToCartMessage).toBeVisible()
    await dp.navigateToCart()
    await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)
    await cp.buyNow()
})
test('Verify continue shopping on cart page',async({page})=>{
    await dp.searchProduct(data.productName,' Add To cart')
    await expect(dp.addToCartMessage).toBeVisible()
    await dp.navigateToCart()
    await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)
    await cp.continueShoping()
    await expect(dp.page).toHaveURL(data.dashboardURL)
})

test("Verify add Product from dashboard page and delete product from cart page",async({page})=>{
    await dp.searchProduct(data.productName,' Add To cart')
    await expect(dp.addToCartMessage).toBeVisible()
    await dp.navigateToCart()
    await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)
    await cp.deleteProduct()
    await expect(cp.emptyCart).toBeVisible()
})
