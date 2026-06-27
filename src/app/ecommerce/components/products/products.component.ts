import { Component, OnInit } from '@angular/core';
import { Product, EcommerceService } from '../../services/ecommerce.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  categories: string[] = ['All'];
  selectedCategory = 'All';
  searchQuery = '';
  sortBy = 'default';

  constructor(private ecomService: EcommerceService) {}

  ngOnInit() {
    this.products = this.ecomService.getProducts();
    this.extractCategories();
  }

  extractCategories() {
    const rawCategories = this.products.map(p => p.category);
    const uniqueCategories = Array.from(new Set(rawCategories));
    this.categories = ['All', ...uniqueCategories];
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  addToCart(product: Product, event: Event) {
    event.stopPropagation(); // Avoid navigating to details
    this.ecomService.addToCart(product);
    
    // Quick feedback transition animation or badge trigger
    const target = event.currentTarget as HTMLElement;
    const originalText = target.innerHTML;
    target.innerHTML = `<i class="bi bi-check-lg"></i> Added`;
    target.classList.add('btn-added');
    
    setTimeout(() => {
      target.innerHTML = originalText;
      target.classList.remove('btn-added');
    }, 1200);
  }

  get filteredProducts(): Product[] {
    let list = [...this.products];

    // Filter by Category
    if (this.selectedCategory !== 'All') {
      list = list.filter(p => p.category === this.selectedCategory);
    }

    // Filter by Search Query
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase().trim();
      list = list.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }

    // Sort Products
    if (this.sortBy === 'priceAsc') {
      list.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'priceDesc') {
      list.sort((a, b) => b.price - a.price);
    } else if (this.sortBy === 'ratingDesc') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }
}
