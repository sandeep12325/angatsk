import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PersonalDetsilsComponent } from "../personal-detsils/personal-detsils.component";
import { AddressComponent } from "../address/address.component";
import { ApiService } from '../../service/api.service';
import { payload } from '../../service/payload.builder';

@Component({
  selector: 'app-payment-tab',
  standalone: true,
  imports: [ReactiveFormsModule, PersonalDetsilsComponent, AddressComponent],
  templateUrl: './payment-tab.component.html',
  styleUrl: './payment-tab.component.scss'
})
export class PaymentTabComponent {
  mainForm!: FormGroup
  constructor(private fb: FormBuilder, private apiser: payload) {
    this.mainForm = fb.group({
      personal: fb.group({
        name: ['', Validators.required],
        email: ['', Validators.required]
      }),
      adress: fb.group({
        city: ['', Validators.required],
        state: ['', Validators.required]
      })
    })
  }

  onPay() {
    if (this.mainForm.invalid) {
      this.mainForm.markAllAsTouched()
    } else {
      const payload = this.apiser.builder(this.mainForm.value)
      console.log(payload);

    }

  }
}
