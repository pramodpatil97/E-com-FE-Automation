# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ordersPageTest.spec.ts >> validate summary page and order id
- Location: tests\ordersPageTest.spec.ts:40:1

# Error details

```
Error: locator.textContent: Target page, context or browser has been closed
Call log:
  - waiting for locator('tbody tr').first().locator('th')

```

# Test source

```ts
  1  | import{test,expect} from '@playwright/test'
  2  | import { ordersPage } from '../pages/ordersPage'
  3  | import { loginPage } from '../pages/loginPage'
  4  | import { dashboardPage } from '../pages/dashboardPage'
  5  | import { cartPage } from '../pages/cartPage'
  6  | import { checkoutPage } from '../pages/checkoutPage'
  7  | import { orderSummaryPage } from '../pages/orderConfirmPage'
  8  | import data from '../testData/dashboardPage.json'
  9  | 
  10 | let lp : loginPage
  11 | let dp: dashboardPage
  12 | let cp : cartPage
  13 | let ck: checkoutPage
  14 | let os: orderSummaryPage
  15 | let op:ordersPage
  16 | 
  17 | test.beforeEach(async({page})=>{
  18 |     lp = new loginPage(page)
  19 |     dp = new dashboardPage(page)
  20 |     cp = new cartPage(page)
  21 |     ck = new checkoutPage(page)
  22 |     os = new orderSummaryPage(page)
  23 |     op = new ordersPage(page)
  24 |    await lp.navigateToUrl(data.url)
  25 |    await lp.loginIntoApplication(data.email,data.pass)
  26 |    await expect(lp.loginPageValidate).toBeVisible()
  27 |    await dp.orders.click()
  28 | 
  29 | })
  30 | 
  31 | test("validate Your Orders Page",async({page})=>{
  32 |     
  33 |     await expect(op.urOrders).toHaveText(data.YourOrders)
  34 | })
  35 | test("validate delete order on orders page",async({page})=>{
  36 |     await op.deleteOrder()
  37 |     await expect(op.deleteOrderMsg).toHaveText(data.deleteSuccessMsg)
  38 | 
  39 | })
  40 | test("validate summary page and order id",async({page})=>{
  41 |     await op.getOrderSummaryPage()
  42 |     await expect(op.orderSummary).toHaveText(data.orderSummaryText)
  43 |   // 1. Target the first row in the orders table
  44 |    const firstRow = op.firstRow
  45 | 
  46 |   // 2. Capture the Order ID from the <th> element in that row
> 47 |   const expectedOrderId = (await firstRow.locator('th').textContent())?.trim();
     |                                                         ^ Error: locator.textContent: Target page, context or browser has been closed
  48 |   expect(expectedOrderId).toBeTruthy();
  49 | 
  50 |   // 3. Click the 'View' button inside that exact same row
  51 |   await op.view.click();
  52 | 
  53 |   // 4. Wait for the Order Summary page and capture the Order ID
  54 |   const summaryOrderIdLocator = op.orderIDOnSummaryPage;
  55 |   await expect(summaryOrderIdLocator).toBeVisible();
  56 |   const actualOrderId = (await summaryOrderIdLocator.textContent())?.trim();
  57 |   // 5. Assert both Order IDs match
  58 |    expect(actualOrderId).toBe(expectedOrderId);
  59 |    // await op.viewOrders.click()
  60 | })
```