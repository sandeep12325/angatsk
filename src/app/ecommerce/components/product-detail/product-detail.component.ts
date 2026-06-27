import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product, EcommerceService } from '../../services/ecommerce.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined;
  quantity = 1;
  
  // Review form fields
  reviewRating = 5;
  reviewComment = '';
  reviewError = '';
  reviewSuccess = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public ecomService: EcommerceService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const idStr = params.get('id');
      if (idStr) {
        const id = parseInt(idStr, 10);
        this.product = this.ecomService.getProductById(id);
      }
    });
  }

  get user() {
    return this.ecomService.currentUser();
  }

  adjustQuantity(amount: number) {
    const nextQty = this.quantity + amount;
    if (nextQty >= 1 && nextQty <= 10) {
      this.quantity = nextQty;
    }
  }

  addToCart() {
    if (this.product) {
      this.ecomService.addToCart(this.product, this.quantity);
      
      // Navigate to cart or show visual notification
      this.router.navigate(['/ecommerce/cart']);
    }
  }

  submitReview() {
    if (!this.user) {
      this.reviewError = 'You must be signed in to submit a review.';
      return;
    }

    if (!this.reviewComment.trim()) {
      this.reviewError = 'Please enter a review comment.';
      return;
    }

    if (this.product) {
      this.ecomService.addProductReview(this.product.id, this.reviewRating, this.reviewComment);
      this.reviewComment = '';
      this.reviewRating = 5;
      this.reviewError = '';
      this.reviewSuccess = 'Thank you! Your review has been added.';

      // Refresh local product instance data
      this.product = this.ecomService.getProductById(this.product.id);

      setTimeout(() => {
        this.reviewSuccess = '';
      }, 3000);
    }
  }
}
