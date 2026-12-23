import{Locator,Page} from '@playwright/test'
import path from 'node:path'

export class orderSummaryPage{
    Page:Page
    thankUText:Locator
    orderHistory:Locator
    orderId:Locator
    product:Locator
    orderSummaryDetails:Locator
    downloadInvoice:Locator

    constructor(page:Page){
        this.Page= page
        this.thankUText= this.Page.locator(".hero-primary")
        this.orderHistory=this.Page.getByText(" Orders History Page ")
        this.orderId= this.Page.locator(".em-spacer-1 .ng-star-inserted")
        this.product= this.Page.locator(".m-3 .title")
        this.orderSummaryDetails= this.Page.locator("div.ng-star-inserted")
        this.downloadInvoice= this.Page.getByRole('button',{name:'Click To Download Order Details in CSV'})


    }

    async getOrderId(): Promise<string>{
    // 1. Capture the Order ID (useful if you want to verify it in the Orders History page next)
    const orderID = await this.orderId.textContent();
    const cleanOrderID = orderID?.replace(/\|/g, '').trim()??'';
    console.log('Order ID:', cleanOrderID);
    return cleanOrderID;
}

async getProductName(): Promise<string> {
  const summaryProductName = await this.product.textContent();
  return summaryProductName?.trim() ?? '';
}
async downloadAndSaveInvoice(){
    const downloadPromise=this.Page.waitForEvent('download')
    await this.downloadInvoice.click()
    const download = await downloadPromise
    const downloadPath = path.join(__dirname,'../download')
    const fileName = download.suggestedFilename()
    const finalFilePath = path.join(downloadPath,fileName)
    download.saveAs(finalFilePath)
}
async goToOrderHistory(){
    await this.orderHistory.click()
}
}