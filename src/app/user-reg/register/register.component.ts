import { Component } from '@angular/core';
import { AdressComponent } from "../adress/adress.component";
import { UserComponent } from "../user/user.component";
import { Address, User } from '../interface';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [UserComponent, AdressComponent, FormsModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  userData!: User;
  addressData!: Address;
  registration!: FormGroup

  constructor(private fb: FormBuilder) {
    this.registration = fb.group({
      user: this.fb.group({
        name: ['', Validators.required],
        age: ['', Validators.required]
      }),
      address: fb.group({
        city: ['', Validators.required],
        state: [{ value: '', disabled: true }, Validators.required,]
      })
    })
  }

  getUserData(data: User) {
    this.userData = data;
  }

  getAddressData(data: Address) {
    this.addressData = data;
  }

  submitForm() {

    // const finalData = {
    //   ...this.userData,
    //   ...this.addressData
    // };

    // console.log(finalData);
    const finalData = {
      ...this.registration.value.user,
      ...this.registration.value.address
    };

    console.log(finalData);


  }
}
