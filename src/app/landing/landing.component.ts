import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../service/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoggedIn = this.authService.isLoggedIn;
  currentUser = this.authService.currentUser;

  // Form values
  contactName = '';
  contactEmail = '';
  contactMessage = '';
  contactSuccess = false;

  navigateToPortal(): void {
    if (this.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    } else {
      this.router.navigate(['/login']);
    }
  }

  onContactSubmit(): void {
    if (this.contactName && this.contactEmail && this.contactMessage) {
      // Mock submit success
      this.contactSuccess = true;
      this.contactName = '';
      this.contactEmail = '';
      this.contactMessage = '';
      setTimeout(() => {
        this.contactSuccess = false;
      }, 5000);
    }
  }
}
