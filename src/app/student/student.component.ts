import { Component, Input } from '@angular/core';
import { address, companyDetails, Employee } from '../models/student';
import { STUDENT_DATA } from '../utils/studntutils';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student.component.html',
  styleUrl: './student.component.scss'
})
export class StudentComponent {
  @Input() employees:any
  studentdata: Employee[] = STUDENT_DATA;
  adress: address = STUDENT_DATA[0].address
  companyDetails: companyDetails = { companyName: '', experience: 0 };

  constructor() {
    console.log(this.adress);
  }
  ngOnChanges()
  {
    console.log("employeeddds",this.employees)
  }


}
