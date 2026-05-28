import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss'
})
export class PaginationComponent {

  @Input() totalItems!: number;
  @Input() pageSize!: number;

  @Output() pageChange = new EventEmitter<number>();

  // ngOnChanges() {
  //   console.log(this.totalItems);
  //   console.log(this.pageSize);

  // }

  currentPage = 1;

  get totalPages() {
    return Math.ceil(this.totalItems / this.pageSize);
  }

  get pages() {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  changePage(page: number) {
    if (page < 1 || page > this.totalPages) return;

    this.currentPage = page;
    this.pageChange.emit(this.currentPage);
  }
  
  ngOnInit()
  {
    // console.log(this.totalPages,this.pages);
    
  }

}
