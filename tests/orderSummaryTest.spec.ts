import { test, expect } from '@playwright/test';
import { loginPage } from '../pages/loginPage';
import { dashboardPage } from '../pages/dashboardPage';
import { checkoutPage } from '../pages/checkoutPage';
import { cartPage } from '../pages/cartPage';
import { orderSummaryPage } from '../pages/orderConfirmPage';
import { ordersPage } from '../pages/ordersPage';
import data from '../testData/dashboardPage.json';

let lp : loginPage
let dp: dashboardPage
let cp : cartPage
let ck: checkoutPage
let os: orderSummaryPage
let op:ordersPage

test.beforeEach(async({page})=>{
    lp = new loginPage(page)
    dp = new dashboardPage(page)
    cp = new cartPage(page)
    ck = new checkoutPage(page)
    os = new orderSummaryPage(page)
    op = new ordersPage(page)
   await lp.navigateToUrl(data.url)
   await lp.loginIntoApplication(data.email,data.pass)
   await expect(lp.loginPageValidate).toBeVisible()
})

// 1. Wait for the confirmation page to load
test("End to End order journey",async({page})=>{
    await dp.searchProduct(data.productName,' Add To cart')
    await expect(dp.addToCartMessage).toBeVisible()
    await dp.navigateToCart()
    await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)
    await cp.navigateToCheckoutPage()
    await expect(ck.paymentMethodText).toHaveText(data.paymentMethodText)
    await ck.enterShippingDetails(data.email,data.address)
    await ck.PlaceOrder()
    await expect(ck.shippingInfoMsg).toHaveText(data.shippingAddressSuccess)
    await expect(os.thankUText).toHaveText(data.thankUMSG);
    await os.downloadAndSaveInvoice()
    const orderId = await os.getOrderId(); // e.g., "6b2a5450e8731b3270eca12d"
    await os.goToOrderHistory()
    await op.verifyOrderExists(orderId);
    await expect(op.urOrders).toHaveText(data.YourOrders)
    const details = await op.getOrderRowDetails(orderId);
    expect(details.orderIdText).toBe(orderId);
    expect(details.productName.toUpperCase()).toBe(data.productName.toUpperCase());
    await dp.signOut()
    await expect(lp.loginbutton).toBeVisible()
    
})

// test("validate Your Orders Page",async({page})=>{
  
// })

// test("validate orderId on orders page",async({page})=>{

// })


//getOrderId