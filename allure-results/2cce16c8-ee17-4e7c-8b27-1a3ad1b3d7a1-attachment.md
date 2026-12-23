# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orderSummaryTest.spec.ts >> End to End order journey
- Location: tests\orderSummaryTest.spec.ts:30:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByLabel(' Orders History Page ')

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
  - table [ref=e26]:
    - rowgroup [ref=e27]:
      - row [ref=e28]:
        - cell [ref=e29]:
          - table [ref=e30]:
            - rowgroup [ref=e31]:
              - row [ref=e32]:
                - cell [ref=e33]
              - row [ref=e34]:
                - cell [ref=e35]
              - row [ref=e36]:
                - cell [ref=e37]
              - row [ref=e38]:
                - cell [ref=e39]:
                  - table [ref=e40]:
                    - rowgroup [ref=e41]:
                      - row [ref=e42]:
                        - cell [ref=e43]:
                          - table [ref=e44]:
                            - rowgroup [ref=e45]:
                              - row [ref=e46]:
                                - cell [ref=e47]:
                                  - heading "Thankyou for the order." [level=1] [ref=e48]
                              - row [ref=e49]:
                                - cell "You can see all the Orders in Orders History Page" [ref=e50]:
                                  - text: You can see all the Orders in
                                  - generic [ref=e51] [cursor=pointer]: Orders History Page
                              - row [ref=e52]:
                                - cell "| 6b2b7cd9e8731b3270ef61df |" [ref=e53]
              - row [ref=e55]:
                - cell [ref=e56]
              - row [ref=e57]:
                - cell [ref=e58]:
                  - table [ref=e59]:
                    - rowgroup [ref=e60]:
                      - row [ref=e61]:
                        - cell [ref=e62]
                      - row [ref=e64]:
                        - cell [ref=e65]:
                          - img "Queen" [ref=e66]
                        - 'cell "ADIDAS ORIGINAL Qty: 1" [ref=e67]':
                          - generic [ref=e68]: ADIDAS ORIGINAL
                          - generic [ref=e69]: "Qty: 1"
                        - cell "$ 11500 Ready to Ship" [ref=e70]:
                          - generic [ref=e71]: $ 11500
                          - strong [ref=e73]: Ready to Ship
                      - row [ref=e74]:
                        - cell "Items in your order may ship separately. View your order for shipping updates." [ref=e75]: Items in your order may ship separately.View your order for shipping updates.
                      - row [ref=e76]:
                        - button "Click To Download Order Details in CSV" [active] [ref=e77] [cursor=pointer]
              - row [ref=e78]:
                - cell [ref=e79]
              - row [ref=e80]:
                - cell [ref=e81]:
                  - table [ref=e82]:
                    - rowgroup [ref=e83]:
                      - row [ref=e84]:
                        - cell [ref=e85]
                      - row [ref=e86]:
                        - cell "Questions? We're on call." [ref=e87]
                      - row [ref=e88]:
                        - cell "Monday to Friday 9am - 9pm" [ref=e89]
                      - row [ref=e90]:
                        - cell "Saturday to Sunday 10am - 6pm" [ref=e91]
                      - row [ref=e92]:
                        - cell "dummywebsite@rahulshettyacademy.com" [ref=e93]
                      - row [ref=e94]:
                        - cell [ref=e95]
              - row [ref=e96]:
                - cell [ref=e97]
              - row
```

# Test source

```ts
  1  | import{Locator,Page} from '@playwright/test'
  2  | import path from 'node:path'
  3  | 
  4  | export class orderSummaryPage{
  5  |     Page:Page
  6  |     thankUText:Locator
  7  |     orderHistory:Locator
  8  |     orderId:Locator
  9  |     product:Locator
  10 |     orderSummaryDetails:Locator
  11 |     downloadInvoice:Locator
  12 | 
  13 |     constructor(page:Page){
  14 |         this.Page= page
  15 |         this.thankUText= this.Page.locator(".hero-primary")
  16 |         this.orderHistory=this.Page.getByLabel(" Orders History Page ")
  17 |         this.orderId= this.Page.locator(".em-spacer-1 .ng-star-inserted")
  18 |         this.product= this.Page.locator(".m-3 .title")
  19 |         this.orderSummaryDetails= this.Page.locator("div.ng-star-inserted")
  20 |         this.downloadInvoice= this.Page.getByRole('button',{name:'Click To Download Order Details in CSV'})
  21 | 
  22 | 
  23 |     }
  24 | 
  25 |     async getOrderId(): Promise<string>{
  26 |     // 1. Capture the Order ID (useful if you want to verify it in the Orders History page next)
  27 |     const orderID = await this.orderId.textContent();
  28 |     const cleanOrderID = orderID?.replace(/\|/g, '').trim()??'';
  29 |     console.log('Order ID:', cleanOrderID);
  30 |     return cleanOrderID;
  31 | }
  32 | 
  33 | async getProductName(): Promise<string> {
  34 |   const summaryProductName = await this.product.textContent();
  35 |   return summaryProductName?.trim() ?? '';
  36 | }
  37 | async downloadAndSaveInvoice(){
  38 |     const downloadPromise=this.Page.waitForEvent('download')
  39 |     await this.downloadInvoice.click()
  40 |     const download = await downloadPromise
  41 |     const downloadPath = path.join(__dirname,'../download')
  42 |     const fileName = download.suggestedFilename()
  43 |     const finalFilePath = path.join(downloadPath,fileName)
  44 |     download.saveAs(finalFilePath)
  45 | }
  46 | async goToOrderHistory(){
> 47 |     await this.orderHistory.click()
     |                             ^ Error: locator.click: Test timeout of 30000ms exceeded.
  48 | }
  49 | }
```