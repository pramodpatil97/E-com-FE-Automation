import { Locator,Page,expect } from "@playwright/test";

export class ordersPage{
    Page:Page
    urOrders:Locator
    rows:Locator
    delete:Locator
    deleteOrderMsg:Locator
    orderIDOnSummaryPage:Locator
    orderSummary: Locator
    viewOrders:Locator
    view:Locator
    firstRow:Locator
    goBackToShop:Locator
    goBackToCart:Locator
    constructor(page:Page){
        this.Page= page
        this.urOrders=this.Page.locator("h1.ng-star-inserted")
        this.rows = this.Page.locator('tbody tr');
        this.delete = this.Page.getByRole('button',{name:'Delete'}).first()
        this.deleteOrderMsg=this.Page.locator(".toast-message.ng-star-inserted")
        this.orderIDOnSummaryPage =this.Page.locator(".col-text.-main").first()
        this.orderSummary=this.Page.getByText("order summary") 
        this.viewOrders=this.Page.getByText(" View Orders ")
        this.view = this.Page.getByRole('button',{name:'View'}).first()
        this.firstRow= this.Page.locator('tbody tr').first();
        this.goBackToShop= this.Page.getByRole('button',{name:"Go Back to Shop"})
        this.goBackToCart= this.Page.getByRole('button',{name:"Go Back to Cart"})
      


    }
    async validateYourOrders(){
      await this.urOrders.textContent()
    }
    async deleteOrder(){
      await this.delete.click()  

    }
    async getOrderSummaryPage(){
      await this.view.click()
      
    }
    async navigateToDashboard(){
      await this.goBackToShop.click()
    }
    async navigateToCart(){
      await this.goBackToCart.click()
    }
    getOrderRow(orderId: string): Locator {
    return this.rows.filter({ hasText: orderId.trim() });
  }
   async verifyOrderExists(orderId: string): Promise<void> {
    const row = this.getOrderRow(orderId.trim());
    await expect(row).toHaveCount(1);
    await expect(row).toBeVisible();
  }

  async getOrderRowDetails(orderId: string): Promise<{
    orderIdText: string;
    productName: string;
    price: string;
  }>
  {
    const row = this.getOrderRow(orderId.trim());
    const cells = row.locator('th, td');

    return {
      orderIdText: (await cells.nth(0).textContent())?.trim() ?? '',
      productName: (await cells.nth(2).textContent())?.trim() ?? '',
      price: (await cells.nth(3).textContent())?.trim() ?? '',
    };
}
}





