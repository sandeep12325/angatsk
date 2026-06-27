import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartItem, EcommerceService } from '../../services/ecommerce.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent {
  promoCode = '';
  appliedDiscount = 0; // percentage
  promoError = '';
  promoSuccess = '';

  constructor(
    public ecomService: EcommerceService,
    private router: Router
  ) {}

  get cartItems(): CartItem[] {
    return this.ecomService.cart();
  }

  get subtotal(): number {
    return this.ecomService.cartTotal();
  }

  get discountAmount(): number {
    return (this.subtotal * this.appliedDiscount) / 100;
  }

  get deliveryCharge(): number {
    return this.subtotal > 2000 || this.subtotal === 0 ? 0 : 150; // free delivery over Rs.2000
  }

  get grandTotal(): number {
    return this.subtotal - this.discountAmount + this.deliveryCharge;
  }

  updateQuantity(productId: number, quantity: number) {
    this.ecomService.updateCartQuantity(productId, quantity);
  }

  removeItem(productId: number) {
    this.ecomService.removeFromCart(productId);
  }

  applyPromo() {
    this.promoError = '';
    this.promoSuccess = '';
    const code = this.promoCode.trim().toUpperCase();

    if (code === 'VOLT20') {
      this.appliedDiscount = 20;
      this.promoSuccess = 'Promo code applied! 20% discount added.';
    } else if (code === 'WELCOME10') {
      this.appliedDiscount = 10;
      this.promoSuccess = 'Promo code applied! 10% discount added.';
    } else {
      this.promoError = 'Invalid promo code. Try WELCOME10 or VOLT20.';
      this.appliedDiscount = 0;
    }
  }

  onProceedToCheckout() {
    const user = this.ecomService.currentUser();
    if (!user) {
      // Redirect to login first
      this.router.navigate(['/ecommerce/login'], { queryParams: { redirect: 'checkout' } });
    } else {
      // Save discount details to sessionStorage to apply during order creation
      sessionStorage.setItem('applied_discount_percentage', this.appliedDiscount.toString());
      this.router.navigate(['/ecommerce/checkout']);
    }
  }
}
