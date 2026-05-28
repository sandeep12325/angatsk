import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PaginationComponent } from "../pagination/pagination.component";
import { useAnimation } from '@angular/animations';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, PaginationComponent],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class TableComponent {
  //  users = Array.from({ length: 100 }, (_, i) => ({
  //   name: `User ${i + 1}`,
  //   email: `user${i + 1}@test.com`,
  //   phone: `98765${(10000 + i).toString().slice(1)}`,
  //   age: 20 + (i % 10)
  // }));

  // currentPage = 1;
  // pageSize = 10;

  // get paginatedData() {
  //   const start = (this.currentPage - 1) * this.pageSize;
  //   console.log(this.currentPage);

  //   return this.users.slice(start, start + this.pageSize);
  // }

  // -----by self-------

  users = Array.from({ length: 100 }, (_, i) => ({
    name: `user ${i + 1}`,
    email: `user ${i + 1}@test@gmail.com`,
    phone: `98765${(100000 + i).toString().slice(1)}`,
    age: 20 + (i % 10),
  }))
  
  currentPage = 1;
  pageSize = 10;

  get paginatedData() {
    let start = (this.currentPage - 1) * this.pageSize;
    return this.users.slice(start,start+ this.pageSize)
  }

  ngOnInit() {
    // console.log(this.paginatedData)
  }

  cureent(event:number)
  {
    this.currentPage=event
  }
}


