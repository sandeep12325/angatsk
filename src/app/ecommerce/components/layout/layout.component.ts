import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { EcommerceService } from '../../services/ecommerce.service';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent {
  constructor(
    public ecomService: EcommerceService,
    private router: Router
  ) {}

  get user() {
    return this.ecomService.currentUser();
  }

  get cartCount() {
    return this.ecomService.cartCount();
  }

  onLogout() {
    this.ecomService.logout();
    this.router.navigate(['/ecommerce/login']);
  }
}
