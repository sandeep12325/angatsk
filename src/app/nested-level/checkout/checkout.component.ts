import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ShippingAddressComponent } from '../shipping-address/shipping-address.component';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ShippingAddressComponent],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent {
  checkoutForm: FormGroup;
  submittedData: any = null;

  constructor(private fb: FormBuilder) {
    this.checkoutForm = this.fb.group({
      orderId: ['ORD-' + Math.floor(10000 + Math.random() * 90000), Validators.required],
      shippingAddress: this.fb.group({
        street: ['', Validators.required],
        city: ['', Validators.required],
        contactPerson: this.fb.group({
          firstName: ['', Validators.required],
          lastName: ['', Validators.required],
          phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
        })
      })
    });
  }

  onSubmit() {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
    } else {
      this.submittedData = this.checkoutForm.value;
      console.log('Submitted Nested Payload:', this.submittedData);
    }
  }

  resetForm() {
    this.submittedData = null;
    this.checkoutForm.reset({
      orderId: 'ORD-' + Math.floor(10000 + Math.random() * 90000)
    });
  }
  
}
