# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ordersPageTest.spec.ts >> validate delete order on orders page
- Location: tests\ordersPageTest.spec.ts:33:1

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'delete' }) resolved to 5 elements:
    1) <button _ngcontent-rtb-c43="" class="btn btn-danger">Delete</button> aka getByRole('button', { name: 'Delete' }).first()
    2) <button _ngcontent-rtb-c43="" class="btn btn-danger">Delete</button> aka getByRole('button', { name: 'Delete' }).nth(1)
    3) <button _ngcontent-rtb-c43="" class="btn btn-danger">Delete</button> aka getByRole('button', { name: 'Delete' }).nth(2)
    4) <button _ngcontent-rtb-c43="" class="btn btn-danger">Delete</button> aka getByRole('button', { name: 'Delete' }).nth(3)
    5) <button _ngcontent-rtb-c43="" class="btn btn-danger">Delete</button> aka getByRole('button', { name: 'Delete' }).nth(4)

Call log:
  - waiting for getByRole('button', { name: 'delete' })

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
    - heading "Your Orders" [level=1] [ref=e26]
    - table [ref=e27]:
      - rowgroup [ref=e28]:
        - row [ref=e29]:
          - columnheader "Order Id" [ref=e30]
          - columnheader "Product Image" [ref=e31]
          - columnheader "Name" [ref=e32]
          - columnheader "Price" [ref=e33]
          - columnheader "Ordered Date" [ref=e34]
          - columnheader "View" [ref=e35]
          - columnheader "Delete" [ref=e36]
      - rowgroup [ref=e37]:
        - row [ref=e38]:
          - rowheader "6b281d87e8731b3270e83137" [ref=e39]
          - cell [ref=e40]
          - cell "ADIDAS ORIGINAL" [ref=e42]
          - cell "$ 11500" [ref=e43]
          - cell "Sun Dec 20" [ref=e44]
          - cell [ref=e45]:
            - button "View" [ref=e46] [cursor=pointer]
          - cell [ref=e47]:
            - button "Delete" [ref=e48] [cursor=pointer]
        - row [ref=e49]:
          - rowheader "6b281f0be8731b3270e8338b" [ref=e50]
          - cell [ref=e51]
          - cell "ADIDAS ORIGINAL" [ref=e53]
          - cell "$ 11500" [ref=e54]
          - cell "Sun Dec 20" [ref=e55]
          - cell [ref=e56]:
            - button "View" [ref=e57] [cursor=pointer]
          - cell [ref=e58]:
            - button "Delete" [ref=e59] [cursor=pointer]
        - row [ref=e60]:
          - rowheader "6b2a3c15e8731b3270ec54d8" [ref=e61]
          - cell [ref=e62]
          - cell "ADIDAS ORIGINAL" [ref=e64]
          - cell "$ 11500" [ref=e65]
          - cell "Tue Dec 22" [ref=e66]
          - cell [ref=e67]:
            - button "View" [ref=e68] [cursor=pointer]
          - cell [ref=e69]:
            - button "Delete" [ref=e70] [cursor=pointer]
        - row [ref=e71]:
          - rowheader "6b2aba60e8731b3270edfad1" [ref=e72]
          - cell [ref=e73]
          - cell "ADIDAS ORIGINAL" [ref=e75]
          - cell "$ 11500" [ref=e76]
          - cell "Tue Dec 22" [ref=e77]
          - cell [ref=e78]:
            - button "View" [ref=e79] [cursor=pointer]
          - cell [ref=e80]:
            - button "Delete" [ref=e81] [cursor=pointer]
        - row [ref=e82]:
          - rowheader "6b2abb5ce8731b3270edfc92" [ref=e83]
          - cell [ref=e84]
          - cell "ADIDAS ORIGINAL" [ref=e86]
          - cell "$ 11500" [ref=e87]
          - cell "Tue Dec 22" [ref=e88]
          - cell [ref=e89]:
            - button "View" [ref=e90] [cursor=pointer]
          - cell [ref=e91]:
            - button "Delete" [ref=e92] [cursor=pointer]
    - generic [ref=e93]: "* If orders Will be more than 7 your last order will get deleted"
  - generic [ref=e95]:
    - button "Go Back to Shop" [ref=e96] [cursor=pointer]
    - button "Go Back to Cart" [ref=e97] [cursor=pointer]
```

# Test source

```ts
  1  | import { Locator,Page,expect } from "@playwright/test";
  2  | 
  3  | export class ordersPage{
  4  |     Page:Page
  5  |     urOrders:Locator
  6  |     rows:Locator
  7  |     delete:Locator
  8  |     deleteOrderMsg:Locator
  9  |     constructor(page:Page){
  10 |         this.Page= page
  11 |         this.urOrders=this.Page.locator("h1.ng-star-inserted")
  12 |         this.rows = this.Page.locator('tbody tr');
  13 |         this.delete = this.Page.getByRole('button',{name:'delete'})
  14 |         this.deleteOrderMsg=this.Page.locator(".toast-message.ng-star-inserted")
  15 | 
  16 |     }
  17 |     async validateYourOrders(){
  18 |       await this.urOrders.textContent()
  19 |     }
  20 |     async deleteOrder(){
> 21 |       await this.delete.click()  
     |                         ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'delete' }) resolved to 5 elements:
  22 | 
  23 |     }
  24 |     getOrderRow(orderId: string): Locator {
  25 |     return this.rows.filter({ hasText: orderId.trim() });
  26 |   }
  27 |    async verifyOrderExists(orderId: string): Promise<void> {
  28 |     const row = this.getOrderRow(orderId.trim());
  29 |     await expect(row).toHaveCount(1);
  30 |     await expect(row).toBeVisible();
  31 |   }
  32 | 
  33 |   async getOrderRowDetails(orderId: string): Promise<{
  34 |     orderIdText: string;
  35 |     productName: string;
  36 |     price: string;
  37 |   }>
  38 |   {
  39 |     const row = this.getOrderRow(orderId.trim());
  40 |     const cells = row.locator('th, td');
  41 | 
  42 |     return {
  43 |       orderIdText: (await cells.nth(0).textContent())?.trim() ?? '',
  44 |       productName: (await cells.nth(2).textContent())?.trim() ?? '',
  45 |       price: (await cells.nth(3).textContent())?.trim() ?? '',
  46 |     };
  47 | }
  48 | }
  49 | 
  50 | 
  51 | 
  52 | 
  53 | 
  54 | 
```