import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartItem, EcommerceService, Order } from '../../services/ecommerce.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit {
  checkoutForm!: FormGroup;
  appliedDiscount = 0; // percentage
  successOrder: Order | null = null;
  showSuccessModal = false;

  constructor(
    private fb: FormBuilder,
    public ecomService: EcommerceService,
    private router: Router
  ) {}

  ngOnInit() {
    // Check if user is logged in, redirect if not
    if (!this.ecomService.currentUser()) {
      this.router.navigate(['/ecommerce/login']);
      return;
    }

    // Redirect if cart is empty
    if (this.ecomService.cart().length === 0) {
      this.router.navigate(['/ecommerce/products']);
      return;
    }

    // Retrieve discount from Cart page
    const savedDiscount = sessionStorage.getItem('applied_discount_percentage');
    if (savedDiscount) {
      this.appliedDiscount = parseInt(savedDiscount, 10) || 0;
    }

    this.initForm();
  }

  initForm() {
    const user = this.ecomService.currentUser();
    this.checkoutForm = this.fb.group({
      fullName: [user ? user.name : '', [Validators.required, Validators.minLength(3)]],
      address: ['', [Validators.required, Validators.minLength(10)]],
      city: ['', [Validators.required]],
      pincode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      paymentMethod: ['cod', [Validators.required]]
    });
  }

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
    return this.subtotal > 2000 ? 0 : 150;
  }

  get grandTotal(): number {
    return this.subtotal - this.discountAmount + this.deliveryCharge;
  }

  onSubmit() {
    if (this.checkoutForm.invalid) {
      return;
    }

    const { address, city, pincode, paymentMethod } = this.checkoutForm.value;
    const fullAddress = `${address}, ${city} - ${pincode}`;

    // Place order
    const order = this.ecomService.checkout(fullAddress, paymentMethod);
    if (order) {
      // Set actual calculated total (accounting for discount)
      order.total = this.grandTotal;
      this.successOrder = order;
      this.showSuccessModal = true;
      
      // Clear sessionStorage discount
      sessionStorage.removeItem('applied_discount_percentage');
    }
  }

  closeModalAndGoToAccount() {
    this.showSuccessModal = false;
    this.router.navigate(['/ecommerce/account']);
  }
}
