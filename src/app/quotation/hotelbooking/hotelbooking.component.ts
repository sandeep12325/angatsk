import { Component } from '@angular/core';
import { ApiService } from '../../service/api.service';
import { FormsModule } from '@angular/forms';
import { DecimalLimitPipe } from './decimal-limit.pipe';

@Component({
  selector: 'app-hotelbooking',
  standalone: true,
  imports: [FormsModule, DecimalLimitPipe],
  templateUrl: './hotelbooking.component.html',
  styleUrl: './hotelbooking.component.scss'
})
export class HotelbookingComponent {
  constructor(private ser: ApiService) {

  }

  clickmethod() {
    this.ser.notify("this is signal data")
  }
  hotels = [
    {
      id: 1,
      name: "Royal Palace",
      location: "Delhi",
      rating: 4.7,
      rooms: [
        {
          roomId: 101,
          roomNumber: "A101",
          type: "Deluxe",
          price: 60.23655,
          editValue: 60.23655,
          isAvailable: true
        },
        {
          roomId: 102,
          roomNumber: "A102",
          type: "Suite",
          price: 5000,
          editValue: 5000,
          isAvailable: false
        },
        {
          roomId: 103,
          roomNumber: "A103",
          type: "Standard",
          price: 2000,
          editValue: 2000,
          isAvailable: true
        }
      ]
    },
    {
      id: 2,
      name: "Grand Resort",
      location: "Mumbai",
      rating: 4.5,
      rooms: [
        {
          roomId: 201,
          roomNumber: "B201",
          type: "Suite",
          price: 60.23655,
          editValue: 60.23655,
          isAvailable: true
        },
        {
          roomId: 202,
          roomNumber: "B202",
          type: "Deluxe",
          price: 3500,
          editValue: 3500,
          isAvailable: false
        },
        {
          roomId: 203,
          roomNumber: "B203",
          type: "Standard",
          price: 2500,
          editValue: 2500,
          isAvailable: true
        }
      ]
    }
  ];


  test() {
    console.log('Current hotels and rooms details:', this.hotels);
  }

}
