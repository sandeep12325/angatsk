import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EcommerceService } from '../../services/ecommerce.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  authForm!: FormGroup;
  isSignUpMode = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private ecomService: EcommerceService,
    private router: Router
  ) {}

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.authForm = this.fb.group({
      name: ['', this.isSignUpMode ? [Validators.required, Validators.minLength(3)] : []],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  toggleMode() {
    this.isSignUpMode = !this.isSignUpMode;
    this.errorMessage = '';
    this.successMessage = '';
    this.initForm();
  }

  onSubmit() {
    if (this.authForm.invalid) {
      this.errorMessage = 'Please fill out all fields correctly.';
      return;
    }

    const { name, email, password } = this.authForm.value;
    this.errorMessage = '';
    this.successMessage = '';

    if (this.isSignUpMode) {
      // Register Flow
      const success = this.ecomService.register({ name, email, password });
      if (success) {
        this.successMessage = 'Account created successfully! Redirecting...';
        setTimeout(() => {
          this.router.navigate(['/ecommerce/products']);
        }, 1500);
      } else {
        this.errorMessage = 'An account with this email address already exists.';
      }
    } else {
      // Login Flow
      const success = this.ecomService.login(email, password);
      if (success) {
        this.successMessage = 'Logged in successfully! Redirecting...';
        setTimeout(() => {
          this.router.navigate(['/ecommerce/products']);
        }, 1200);
      } else {
        this.errorMessage = 'Invalid email or password. Please try again.';
      }
    }
  }

  loadDemoCredentials(email: string) {
    this.isSignUpMode = false;
    this.initForm();
    this.authForm.patchValue({
      email: email,
      password: 'password123'
    });
  }
}
