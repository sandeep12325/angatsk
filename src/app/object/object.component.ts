import { Component } from '@angular/core';
import { ApiService } from '../service/api.service';
interface Employee {
  id: number;
  name: string;
  email?: string;
}
@Component({
  selector: 'app-object',
  standalone: true,
  imports: [],
  templateUrl: './object.component.html',
  styleUrl: './object.component.scss'
})

export class ObjectComponent {

  constructor(private objSer: ApiService) {

  }

  obj = {
    name: '',
    address: {
      add: '',
      vill: ''
    }
  }
  

  onChange() {
    const driverName = this.objSer.person.personalInfo.contact.address.location.nearbyPlaces[0].details.transport.availability.drivers[0].driverName
    console.log(driverName);
  }



  emp1= {
    id: 1,
    name: 'Rahul',
    email: 'aman@gmail.com'
  }

  emp2: Employee = {
    id: 2,
    name: 'Aman',
    email: 'aman@gmail.com'
  }
  ngOnInit() {
    this.onChange()

    console.log(this.emp1?.email ?? 'Email not found');
    
  }

}
