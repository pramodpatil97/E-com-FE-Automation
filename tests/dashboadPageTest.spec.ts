// username =pramod@gmail.com
// password =pramod

import{test,expect} from '@playwright/test'
import { dashboardPage } from '../pages/dashboardPage'
import {loginPage} from '../pages/loginPage' 
import { cartPage } from '../pages/cartPage'
import data from '../testData/dashboardPage.json'

// hardcoded data for test
// const url = "https://rahulshettyacademy.com/client/#/auth/login"
// let email = 'pramod@gmail.com'
// let pass = 'pramod'
// let productName = 'ADIDAS ORIGINAL'
// let HighestPriceProductName = "iphone 13 pro"

 let lp : loginPage
 let dp : dashboardPage
 let cp : cartPage
 
// apply hooks concept
 test.beforeEach(async({page})=>{
    lp = new loginPage(page)
    dp = new dashboardPage(page)
    cp = new cartPage(page)
    await lp.navigateToUrl(data.url)
    await lp.loginIntoApplication(data.email,data.pass)
    await expect(lp.loginPageValidate).toBeVisible()
})
test('validate dashboard page',async({page})=>{
    await expect(page).toHaveURL(data.dashboardURL)
})
// test method
test('add to cart',async()=>{
await dp.searchProduct(data.productName,' Add To cart')
console.log(data.productName);
await expect(dp.addToCartMessage).toBeVisible()
await dp.navigateToCart()
await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)
})
test('add 2 products to cart',async()=>{
await dp.searchProduct(data.productName,' Add To cart')
console.log(data.productName);
await expect(dp.addToCartMessage).toBeVisible()
await dp.searchProduct(data.productName2,' Add To cart')
console.log(data.productName2);
await expect(dp.addToCartMessage).toBeVisible()
await dp.navigateToCart()
await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)
await expect(dp.viewPageZaraProduct).toHaveText(data.productName2)
})
test('add 3 products to cart',async()=>{
await dp.searchProduct(data.productName,' Add To cart')
console.log(data.productName);
await expect(dp.addToCartMessage).toBeVisible()
await dp.searchProduct(data.productName2,' Add To cart')
console.log(data.productName2);
await expect(dp.addToCartMessage).toBeVisible()
await dp.searchProduct(data.productName3,' Add To cart')
console.log(data.productName3);
await expect(dp.addToCartMessage).toBeVisible()
await dp.navigateToCart()
await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)
await expect(dp.viewPageZaraProduct).toHaveText(data.productName2)
await expect(dp.viewPageIphoneProduct).toHaveText(data.productName3)
})

test('view product',async()=>{
await dp.searchProduct(data.productName,'View')
await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)
})

test('add to cart from view page',async()=>{
await dp.searchProduct(data.productName,'View')
await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)
await dp.addToCartFromViewPage()
await expect(dp.addToCartMessage).toBeVisible()
await dp.navigateToCart()
await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)

})

test('verify max visible product message on page',async()=>{
    await expect(dp.maxProductOnPage).toHaveText(data.blinkMsg)

})
test('verify empty cart',async()=>{
await dp.navigateToCart()
await expect(cp.emptyCart).toBeVisible()
})

test('verify sub-categories filter functionality',async()=>{
 await dp.shoesCheckbox.check()
 await expect(dp.noProduct).toBeVisible()
 await expect(dp.showingProducts).toHaveText(data.Showing0Products)
})

test("verify price range filter functionality",async()=>{
    await dp.enterValuesintoPriceRangeField("15000","500000")
    await dp.maxPricefield.press('Enter');
    await expect(dp.showingProducts).toHaveText(data.Showing1Products)
    await expect(dp.products).toContainText(data.productName3);

})

test('navigate to orders',async()=>{
await dp.navigateToOrders()
})

test('sign out',async()=>{
await dp.signOut()
await expect(lp.loginbutton).toBeVisible()
})