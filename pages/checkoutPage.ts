
import{Locator,Page} from '@playwright/test'

export class checkoutPage {
     Page:Page
     paymentMethodText:Locator
     userMail:Locator
     userAddress:Locator
     countryText:Locator
     placeOrder:Locator
     shippingInfoMsg:Locator
     countryResults:Locator
     selectCountry:Locator
     thankuMsg:Locator
     applyCoupon:Locator
     enterCoupon:Locator

     constructor(page:Page){
     this.Page=page
     this.paymentMethodText=this.Page.getByText(" Payment Method ")
     this.userMail = this.Page.locator(".text-validated.ng-valid")
     this.userAddress = this.Page.getByPlaceholder("Select Country")
     this.countryText = this.Page.getByText(" India")
     this.placeOrder = this.Page.getByText("Place Order")
     this.shippingInfoMsg= this.Page.locator(".toast-title.ng-star-inserted")
     this.countryResults = this.Page.locator('.ta-results.list-group.ng-star-inserted');
     this.selectCountry=this.Page.getByText("India")
     this.thankuMsg= this.Page.locator(".hero-primary")
     this.applyCoupon = this.Page.getByRole('button',{name:'Apply Coupon'})
     this.enterCoupon = this.Page.locator("input.ng-valid.ng-touched")

     }

     async enterShippingDetails(username:string,userAddress:string){
        await this.paymentMethodText.visible()
        await this.userMail.fill(username)
        await this.userAddress.press('Enter')
        await this.userAddress.pressSequentially(userAddress, { delay: 100 });
        const dropdown = this.countryResults
        await dropdown.waitFor();
        await dropdown.getByRole('button', { name: 'India' }).last().click();
     }
     async emptyShippingDetails(MTusername:string,MTuserAddress:string){
        await this.paymentMethodText.visible()
        await this.userMail.fill(MTusername)
        await this.userAddress.fill(MTuserAddress)
        await this.userAddress.press('Enter')
     }

     async PlaceOrder(){
        await this.placeOrder.click()
     }
     async ApplyCoupon(){
      await this.applyCoupon.click()
     }
     async EnterCoupon(coupon:string){
      this.enterCoupon.fill(coupon)
     }

}