import {Locator, Page} from '@playwright/test'
export class dashboardPage{
    
    page:Page
    products:Locator
    homePageProductPrice:Locator
    viewPageProductPrice:Locator
    viewPageAdidasProduct:Locator
    viewPageZaraProduct:Locator
    viewPageIphoneProduct:Locator
    addToCartButton:Locator
    addToCartMessage:Locator
    orders:Locator
    signOutButton:Locator
    shoesCheckbox:Locator
    noProduct:Locator
    showingProducts:Locator
    minPricefield:Locator
    maxPricefield:Locator
    maxProductOnPage:Locator
    viewPageAddToCart:Locator

    

    constructor(page:Page){
this.page=page
this.products= this.page.locator('div.card-body')
this.homePageProductPrice=this.page.locator('.text-muted')
this.viewPageProductPrice=this.page.locator('rtl-text h3')
this.viewPageAdidasProduct= this.page.getByText('ADIDAS ORIGINAL')
this.viewPageZaraProduct= this.page.getByText("ZARA COAT 3")
this.viewPageIphoneProduct= this.page.getByText("iphone 13 pro")
this.addToCartMessage = this.page.getByLabel('Product Added To Cart')
this.addToCartButton = this.page.locator('[routerlink="/dashboard/cart"]')
this.viewPageAddToCart = this.page.getByRole('button',{name:"Add to Cart"})
this.orders = this.page.getByRole('button',{name:'ORDERS'})
this.signOutButton = this.page.getByRole('button',{name:'Sign Out'})
this.shoesCheckbox = this.page.locator('#sidebar div').filter({ hasText: /^shoes$/i })
                     .filter({ hasNot: page.locator('div') }).getByRole('checkbox');
this.noProduct = page.locator('.toast-title.ng-star-inserted')
this.showingProducts = page.locator(".text-muted.m-2")
this.minPricefield = page.getByRole('textbox', { name: 'Min Price' })
this.maxPricefield = page.getByRole('textbox', { name: 'Max Price' })
this.maxProductOnPage = page.locator('.m-2.blink_me')

    }

//        getProductName(productName: string): Locator {
//         return this.products
//         .locator('b')
//         .filter({ hasText: new RegExp(`^\\s*${productName.trim()}\\s*$`, 'i') });
// }
//methods - write a method to select product add to cart and view product
//string literals value type
async searchProduct(productName:string,button:"View" |" Add To cart"){

await this.products.nth(0).waitFor()//optional to wait
const totalCountOfProduct = await this.products.count()

//iterate through all the product one by one
for(let i=0; i<totalCountOfProduct;i++){
    const product = await this.products.nth(i)
    //capture the text content from each product
    //we need to use locator chaining method here
    const productText = await product.locator('b').textContent()
    if(productText?.trim().toLowerCase() === productName.trim().toLowerCase()){
      //find the button and click 
      await product.getByRole('button',{name:button}).click()
      break;
    }
}
}
async navigateToCart(){
await this.addToCartButton.click()
}
async addToCartFromViewPage(){
await this.viewPageAddToCart.click()
}
async navigateToOrders(){
await this.orders.click()
}
async validateZeroProductDashboardPage(){
await this.shoesCheckbox.check()
}
async signOut(){
await this.signOutButton.click()
}
async enterValuesintoPriceRangeField(minPrice:string,maxPrice:string){
    await this.minPricefield.fill(minPrice)
    await this.maxPricefield.fill(maxPrice)
}
}
