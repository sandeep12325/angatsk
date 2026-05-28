import { Component } from '@angular/core';
import { Employee } from '../models/user';
import { ApiService } from '../service/api.service';
import { CommonModule } from '@angular/common';
import { StudentComponent } from "../student/student.component";
import { hotelBookings } from '../models/hotel,model';
import { Hotel_DATA } from '../utils/bank.data';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule, StudentComponent],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.scss'
})
export class EmployeeComponent {

  employees: Employee[] = [];
  hotelBookings: hotelBookings[] = Hotel_DATA;

  

  constructor(private apiser: ApiService) { };


  ngOnInit() {
    this.loademployess();
    this.employees = this.apiser.getEmployees();
    console.log(this.employees)

  }
  loademployess() {
    this.employees = [

      {
        id: 1,

        personalDetails: {
          firstName: 'Rahss32ul',
          lastName: 'Sharma',
          email: 'rahul@gmail.com',
          phone: 9876543210
        },

        address: {
          city: 'Delhi',
          state: 'Delhi',
          pincode: 110001
        },

        education: [
          {
            degree: 'B.Tech',
            college: 'ABC College',
            passingYear: 2022
          }
        ]
      },

      {
        id: 2,

        personalDetails: {
          firstName: 'Amit',
          lastName: 'Verma',
          email: 'amit@gmail.com',
          phone: 9999999999
        },

        address: {
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: 400001
        },

        education: [
          {
            degree: 'MCA',
            college: 'XYZ College',
            passingYear: 2021
          }
        ]
      }

    ];

    this.apiser.saveEmployees(this.employees)
  }



}
