# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ordersPageTest.spec.ts >> validate cart page navigation from orders
- Location: tests\ordersPageTest.spec.ts:70:1

# Error details

```
TypeError: Cannot read properties of undefined (reading 'context')
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e5]:
    - generic [ref=e7]:
      - link "Automation Automation Practice":
        - /url: ""
        - generic [ref=e8] [cursor=pointer]:
          - heading "Automation" [level=3] [ref=e9]
          - paragraph [ref=e10]: Automation Practice
    - text: 
    - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e11] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/hyd-qa-summit
    - list [ref=e12]:
      - listitem [ref=e13] [cursor=pointer]:
        - button " HOME" [ref=e14]:
          - generic [ref=e15]: 
          - text: HOME
      - listitem
      - listitem [ref=e16] [cursor=pointer]:
        - button " ORDERS" [ref=e17]:
          - generic [ref=e18]: 
          - text: ORDERS
      - listitem [ref=e19] [cursor=pointer]:
        - button " Cart" [ref=e20]:
          - generic [ref=e21]: 
          - text: Cart
      - listitem [ref=e22] [cursor=pointer]:
        - button "Sign Out" [ref=e23]:
          - generic [aria-hidden] [ref=e24]: 
          - text: Sign Out
  - generic [ref=e25]:
    - generic [ref=e26]:
      - heading "My Cart" [level=1] [ref=e27]
      - button "Continue Shopping❯" [ref=e28] [cursor=pointer]
    - heading "No Products in Your Cart !" [level=1] [ref=e30]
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
  40 | test("Validate orders view functionality",async({page})=>{
  41 |    await op.getOrderSummaryPage()
  42 |    await expect(op.orderSummary).toHaveText(data.orderSummaryText)
  43 |    await op.viewOrders.click()
  44 | })
  45 | test("validate summary page and order id",async({page})=>{
  46 |   
  47 |   // 1. Target the first row in the orders table
  48 |    const firstRow = op.firstRow
  49 | 
  50 |   // 2. Capture the Order ID from the <th> element in that row
  51 |   const expectedOrderId = (await firstRow.locator('th').textContent())?.trim();
  52 |   expect(expectedOrderId).toBeTruthy();
  53 | 
  54 |   // 3. Click the 'View' button inside that exact same row
  55 |   await op.view.click();
  56 | 
  57 |   // 4. Wait for the Order Summary page and capture the Order ID
  58 |   const summaryOrderIdLocator = op.orderIDOnSummaryPage;
  59 |   await expect(summaryOrderIdLocator).toBeVisible();
  60 |   const actualOrderId = (await summaryOrderIdLocator.textContent())?.trim();
  61 |   // 5. Assert both Order IDs match
  62 |    expect(actualOrderId).toBe(expectedOrderId);
  63 |    
  64 | })
  65 | 
  66 | test("validate dashboard page navigation from orders",async({page})=>{
  67 |     await op.navigateToDashboard()
  68 |     expect(dp.page).toHaveURL(data.dashboardURL)
  69 | })
  70 | test("validate cart page navigation from orders",async({page})=>{
  71 |     await op.navigateToCart()
> 72 |     expect(cp.page).toHaveURL(data.cartURLURL)
     |                     ^ TypeError: Cannot read properties of undefined (reading 'context')
  73 | })
```