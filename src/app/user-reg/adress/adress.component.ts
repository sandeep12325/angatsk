import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Address } from '../interface';

@Component({
  selector: 'app-adress',
  standalone: true,
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './adress.component.html',
  styleUrl: './adress.component.scss'
})
export class AdressComponent {

  // @Output() addressDataEvent = new EventEmitter<Address>();

  // address: Address = {
  //   city: '',
  //   state: ''
  // };

  // sendAddress() {
  //   this.addressDataEvent.emit(this.address);
  // }
  
   @Input() addressForm!: FormGroup | any
}