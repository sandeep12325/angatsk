import { Component, OnInit, inject, NgZone } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../service/auth.service';
import { RecaptchaModule } from "ng-recaptcha";

// Declare the global grecaptcha object provided by the reCAPTCHA v3 script
declare const grecaptcha: any;

@Component({
  selector: 'app-captcha-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink,RecaptchaModule],
  templateUrl: './captcha-login.component.html',
  styleUrl: './captcha-login.component.scss'
})
export class CaptchaLoginComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private ngZone = inject(NgZone);

  loginForm!: FormGroup;
  submitted = false;
  isLoading = false;
  errorMessage = '';
  captchaResolved = false;
  captchaToken = '';
  captchaScore: number | null = null;

  // Google reCAPTCHA v3 site key
  readonly RECAPTCHA_SITE_KEY = '6Lc7l08tAAAAAGz-wp4Qy2nk3tEWexS2ly6g9Fba';

  // Static demo credentials
  readonly demoEmail = 'admin@demo.com';
  readonly demoPassword = 'password123';

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  /**
   * Executes reCAPTCHA v3 invisibly and returns a promise with the token.
   * reCAPTCHA v3 runs in the background — no checkbox or user interaction needed.
   */
  private executeRecaptcha(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (typeof grecaptcha !== 'undefined') {
        grecaptcha.ready(() => {
          grecaptcha.execute(this.RECAPTCHA_SITE_KEY, { action: 'login' })
            .then((token: string) => {
              resolve(token);
            })
            .catch((error: any) => {
              reject(error);
            });
        });
      } else {
        reject(new Error('reCAPTCHA script not loaded'));
      }
    });
  }

  async onSubmit(): Promise<void> {
    this.submitted = true;
    this.errorMessage = '';

    if (this.loginForm.invalid) {
      return;
    }

    this.isLoading = true;

    // 1. Execute reCAPTCHA v3 verification
    try {
      const token = await this.executeRecaptcha();
      this.captchaToken = token;
      this.captchaResolved = true;

      // In production, you'd send this token to your backend to verify with the secret key.
      // For this demo, we just check that we got a token back.
      console.log('reCAPTCHA v3 token received:', token);
    } catch (error) {
      this.ngZone.run(() => {
        this.isLoading = false;
        this.errorMessage = 'reCAPTCHA verification failed. Please refresh and try again.';
        this.captchaResolved = false;
      });
      return;
    }

    const { email, password } = this.loginForm.value;

  
  }

    siteKey = '6Lccrk8tAAAAANEeI_E3lMQK6mRB0C0dtrn7qVZ2';

  // captchaToken: string = '';

  resolved(token: string | null) {

    console.log(token);

    if (token) {
      this.captchaToken = token;
    }
  }
}
