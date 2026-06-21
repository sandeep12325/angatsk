import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ContactPersonComponent } from '../contact-person/contact-person.component';

@Component({
  selector: 'app-shipping-address',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ContactPersonComponent],
  templateUrl: './shipping-address.component.html',
  styleUrl: './shipping-address.component.scss'
})
export class ShippingAddressComponent {
  @Input() checkoutForm!: FormGroup;

  get shippingForm(): FormGroup {
    return this.checkoutForm.get('shippingAddress') as FormGroup;
  }
}
