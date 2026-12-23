import{Locator,Page} from '@playwright/test'

export class cartPage{
    Page:Page
    mycart:Locator
    continueShooping:Locator
    emptyCart:Locator
    BuyNow:Locator
    deleteItem:Locator
    checkout:Locator
    constructor(page:Page){
        this.Page=page
        this.mycart=this.Page.getByText('My Cart')
        this.continueShooping=this.Page.getByRole('button',{name:'Continue Shopping'})
        this.emptyCart=this.Page.getByText('No Products in Your Cart !')
        this.BuyNow=this.Page.getByRole('button',{name:'Buy Now'})
        this.deleteItem=this.Page.locator('.fa.fa-trash-o')
        this.checkout=this.Page.getByRole('button',{name:'Checkout'})
    }

    async navigateToCheckoutPage(){
        await this.checkout.click()
    }

    async buyNow(){
        await this.BuyNow.click()
    }
    async continueShoping(){
     await this.continueShooping.click()
    }

    async deleteProduct(){
        await this.deleteItem.click()
    }

    
}
