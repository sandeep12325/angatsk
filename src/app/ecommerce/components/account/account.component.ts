import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EcommerceService, Order, CustomerUser } from '../../services/ecommerce.service';

@Component({
  selector: 'app-account',
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.scss']
})
export class AccountComponent implements OnInit {
  orders: Order[] = [];

  constructor(
    public ecomService: EcommerceService,
    private router: Router
  ) {}

  ngOnInit() {
    if (!this.ecomService.currentUser()) {
      this.router.navigate(['/ecommerce/login']);
      return;
    }
    this.loadOrders();
  }

  get user(): CustomerUser | null {
    return this.ecomService.currentUser();
  }

  loadOrders() {
    this.orders = this.ecomService.getCustomerOrders();
  }

  onSignOut() {
    this.ecomService.logout();
    this.router.navigate(['/ecommerce/login']);
  }
}
