import { Component } from '@angular/core';
import { ApiService } from '../../service/api.service';

@Component({
  selector: 'app-hotelbooking',
  standalone: true,
  imports: [],
  templateUrl: './hotelbooking.component.html',
  styleUrl: './hotelbooking.component.scss'
})
export class HotelbookingComponent {
  constructor(private ser: ApiService) {

  }

  clickmethod() {
    this.ser.notify("this is signal data")
  }

}
