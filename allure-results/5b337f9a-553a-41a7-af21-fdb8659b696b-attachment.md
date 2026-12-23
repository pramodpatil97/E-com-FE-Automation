# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cartPageTest.spec.ts >> Verify checkout product functionality
- Location: tests\cartPageTest.spec.ts:55:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByText('paymentMethodText')
Expected: " Payment Method "
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" getByText('paymentMethodText') with timeout 5000ms
  - waiting for getByText('paymentMethodText')

```

```yaml
- navigation:
  - link "Automation Automation Practice":
    - /url: ""
    - heading "Automation" [level=3]
    - paragraph: Automation Practice
  - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!":
    - /url: https://rahulshettyacademy.com/hyd-qa-summit
  - list:
    - listitem:
      - button " HOME"
    - listitem
    - listitem:
      - button " ORDERS"
    - listitem:
      - button " Cart 1"
    - listitem:
      - button "Sign Out"
- text: "ADIDAS ORIGINAL $ 11500 Quantity: 1"
- list:
  - listitem: Apple phone
- text: Payment Method Credit Card Paypal SEPA Invoice Personal Information Credit Card Number
- textbox: 4542 9931 9292 2293
- text: Expiry Date
- combobox:
  - option "01" [selected]
  - option "02"
  - option "03"
  - option "04"
  - option "05"
  - option "06"
  - option "07"
  - option "08"
  - option "09"
  - option "10"
  - option "11"
  - option "12"
- combobox:
  - option "01"
  - option "02"
  - option "03"
  - option "04"
  - option "05"
  - option "06"
  - option "07"
  - option "08"
  - option "09"
  - option "10"
  - option "11"
  - option "12"
  - option "13"
  - option "14"
  - option "15"
  - option "16" [selected]
  - option "17"
  - option "18"
  - option "19"
  - option "20"
  - option "21"
  - option "22"
  - option "23"
  - option "24"
  - option "25"
  - option "26"
  - option "27"
  - option "28"
  - option "29"
  - option "30"
  - option "31"
- text: CVV Code ?
- textbox
- text: Name on Card
- textbox
- text: Apply Coupon
- textbox
- button "Apply Coupon"
- text: Shipping Information pramod@gmail.com
- textbox: pramod@gmail.com
- textbox "Select Country"
- text: Place Order
```

# Test source

```ts
  1  | import{test,expect} from '@playwright/test'
  2  | import { dashboardPage } from '../pages/dashboardPage'
  3  | import {loginPage} from '../pages/loginPage' 
  4  | import { cartPage } from '../pages/cartPage'
  5  | import data from '../testData/dashboardPage.json'
  6  | import { checkoutPage } from '../pages/checkoutPage'
  7  | 
  8  | let lp : loginPage
  9  | let dp: dashboardPage
  10 | let cp : cartPage
  11 | let ck: checkoutPage
  12 | test.beforeEach(async({page})=>{
  13 |     lp = new loginPage(page)
  14 |     dp = new dashboardPage(page)
  15 |     cp = new cartPage(page)
  16 |     ck = new checkoutPage(page)
  17 |    await lp.navigateToUrl(data.url)
  18 |    await lp.loginIntoApplication(data.email,data.pass)
  19 |    await expect(lp.loginPageValidate).toBeVisible()
  20 | })
  21 | 
  22 | test("Verify empty cart",async({page})=>{
  23 |     await dp.navigateToCart()
  24 |     await expect(cp.emptyCart).toBeVisible()
  25 | })
  26 | 
  27 | test("Verify cart page is visible",async({page})=>{
  28 |    await dp.navigateToCart()
  29 |    await expect(cp.mycart).toBeVisible()
  30 | })
  31 | 
  32 | test('Verify add to cart and place buy order',async({page})=>{
  33 |     await dp.searchProduct(data.productName,' Add To cart')
  34 |     await expect(dp.addToCartMessage).toBeVisible()
  35 |     await dp.navigateToCart()
  36 |     await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)
  37 |     await cp.buyNow.click()
  38 | })
  39 | test('Verify click on continue shopping on cart page',async({page})=>{
  40 |     await dp.searchProduct(data.productName,' Add To cart')
  41 |     await expect(dp.addToCartMessage).toBeVisible()
  42 |     await dp.navigateToCart()
  43 |     await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)
  44 |     await cp.continueShooping.click()
  45 |     await expect(dp.page).toHaveURL(data.dashboardURL)
  46 | })
  47 | 
  48 | test("Verify add Product from dashboard page and delete product from cart page",async({page})=>{
  49 |     await dp.searchProduct(data.productName,' Add To cart')
  50 |     await expect(dp.addToCartMessage).toBeVisible()
  51 |     await dp.navigateToCart()
  52 |     await cp.deleteItem.click()
  53 |     await expect(cp.emptyCart).toBeVisible()
  54 | })
  55 | test("Verify checkout product functionality",async({page})=>{
  56 |     await dp.searchProduct(data.productName,' Add To cart')
  57 |     await expect(dp.addToCartMessage).toBeVisible()
  58 |     await dp.navigateToCart()
  59 |     await expect(dp.viewPageAdidasProduct).toHaveText(data.productName)
  60 |     await cp.navigateToCheckoutPage()
> 61 |     await expect(ck.paymentMethodText).toHaveText(data.paymentMethodText)
     |                                        ^ Error: expect(locator).toHaveText(expected) failed
  62 | })
  63 | 
  64 | 
```