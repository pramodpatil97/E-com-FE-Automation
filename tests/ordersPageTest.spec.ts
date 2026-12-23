import{test,expect} from '@playwright/test'
import { ordersPage } from '../pages/ordersPage'
import { loginPage } from '../pages/loginPage'
import { dashboardPage } from '../pages/dashboardPage'
import { cartPage } from '../pages/cartPage'
import { checkoutPage } from '../pages/checkoutPage'
import { orderSummaryPage } from '../pages/orderConfirmPage'
import data from '../testData/dashboardPage.json'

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
   await dp.orders.click()

})

test("verify Your Orders Page",async({page})=>{
    await expect(op.urOrders).toHaveText(data.YourOrders)
})
test("verify order delete on orders page",async({page})=>{
    await op.deleteOrder()
    await expect(op.deleteOrderMsg).toHaveText(data.deleteSuccessMsg)

})
test("verify orders view functionality",async({page})=>{
   await op.getOrderSummaryPage()
   await expect(op.orderSummary).toHaveText(data.orderSummaryText)
   await op.viewOrders.click()
})
test("verify summary page and order id",async({page})=>{
  
  // 1. Target the first row in the orders table
   const firstRow = op.firstRow

  // 2. Capture the Order ID from the <th> element in that row
  const expectedOrderId = (await firstRow.locator('th').textContent())?.trim();
  expect(expectedOrderId).toBeTruthy();

  // 3. Click the 'View' button inside that exact same row
  await op.view.click();

  // 4. Wait for the Order Summary page and capture the Order ID
  const summaryOrderIdLocator = op.orderIDOnSummaryPage;
  await expect(summaryOrderIdLocator).toBeVisible();
  const actualOrderId = (await summaryOrderIdLocator.textContent())?.trim();
  // 5. Assert both Order IDs match
   expect(actualOrderId).toBe(expectedOrderId);
   
})

test("verify dashboard page navigation from orders",async({page})=>{
    await op.navigateToDashboard()
    expect(dp.page).toHaveURL(data.dashboardURL)
})
test("verify cart page navigation from orders",async({page})=>{
    await op.navigateToCart()
    expect(page).toHaveURL(data.cartURL)
})