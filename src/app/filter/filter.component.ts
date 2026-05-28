import { Component } from '@angular/core';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss'
})
export class FilterComponent {

  employees = [
    { id: 1, name: 'Rahul', startDate: '2024-01-10' },
    { id: 2, name: 'Amit', startDate: '2024-02-15' },
    { id: 3, name: 'Rohan', startDate: '2024-03-20' },
    { id: 4, name: 'Neha', startDate: '2024-04-05' },
    { id: 5, name: 'Priya', startDate: '2024-05-11' },
    { id: 6, name: 'Karan', startDate: '2024-06-25' },
    { id: 7, name: 'Anjali', startDate: '2024-07-12' },
    { id: 8, name: 'Vikas', startDate: '2024-08-18' },
    { id: 9, name: 'Pooja', startDate: '2024-09-09' },
    { id: 10, name: 'Manish', startDate: '2024-10-01' }
  ];

  filteredEmployees = [...this.employees];

  searchName: string = '';
  searchDate: string = '';

  filterName(event: Event) {

    this.searchName =
      (event.target as HTMLInputElement).value.toLowerCase();

    this.applyFilter();

  }

  filterDate(event: Event) {

    this.searchDate =
      (event.target as HTMLInputElement).value;

    this.applyFilter();

  }

  applyFilter() {

    this.filteredEmployees = this.employees.filter(emp => {

      const matchName =
        emp.name.toLowerCase().includes(this.searchName);

      const matchDate =
        this.searchDate === '' ||
        emp.startDate === this.searchDate;

      return matchName && matchDate;

    });

  }

}