import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { User } from '../interface'

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {

  // @Output() userDataEvent = new EventEmitter<User>();

  // user: User = {
  //   name: '',
  //   age: 0
  // };

  // sendData() {
  //   this.userDataEvent.emit(this.user);
  // }

  @Input() userForm!:FormGroup | any

}