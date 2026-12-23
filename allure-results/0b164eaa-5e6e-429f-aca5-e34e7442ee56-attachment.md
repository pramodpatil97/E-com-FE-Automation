# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ordersPageTest.spec.ts >> validate summary page and order id
- Location: tests\ordersPageTest.spec.ts:40:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'View' }).first()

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
  - generic [ref=e28]:
    - paragraph [ref=e30]: Thank you for Shopping With Us
    - generic [ref=e31]:
      - generic [ref=e32]: order summary
      - generic [ref=e34]:
        - text: Order Id
        - generic [ref=e35]: 6b2abb5ce8731b3270edfc92
      - generic [ref=e37]:
        - generic [ref=e39]:
          - generic [ref=e40]: Billing Address
          - paragraph [ref=e41]: pramod@gmail.com
          - paragraph [ref=e42]: Country - India
        - generic [ref=e44]:
          - generic [ref=e45]: Delivery Address
          - paragraph [ref=e46]: pramod@gmail.com
          - paragraph [ref=e47]: Country - India
      - generic [ref=e48]: Product Ordered
      - generic [ref=e56]:
        - generic [ref=e57]: ADIDAS ORIGINAL
        - generic [ref=e58]:
          - generic [ref=e59]: by ECOM
          - generic [ref=e60]: $ 11500
      - generic [ref=e61]: View Orders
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
> 43 |     await op.viewOrders.click()
     |                   ^ Error: locator.click: Test timeout of 30000ms exceeded.
  44 | })
```