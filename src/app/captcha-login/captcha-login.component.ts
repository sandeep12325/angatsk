import { Component, OnInit, AfterViewInit, inject, NgZone } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../service/auth.service';

// Declare the global grecaptcha object provided by the reCAPTCHA script
declare const grecaptcha: any;

@Component({
  selector: 'app-captcha-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './captcha-login.component.html',
  styleUrl: './captcha-login.component.scss'
})
export class CaptchaLoginComponent implements OnInit, AfterViewInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private ngZone = inject(NgZone);

  loginForm!: FormGroup;
  submitted = false;
  isLoading = false;
  errorMessage = '';
  captchaResolved = false;
  private recaptchaWidgetId: number | null = null;

  // Google reCAPTCHA v2 test site key (always passes — for demo only)
  readonly RECAPTCHA_SITE_KEY = '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';

  // Static demo credentials
  readonly demoEmail = 'admin@demo.com';
  readonly demoPassword = 'password123';

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngAfterViewInit(): void {
    this.renderRecaptcha();
  }

  /**
   * Renders the reCAPTCHA v2 widget inside the designated container div.
   * Retries if the grecaptcha API hasn't loaded yet (async script).
   */
  private renderRecaptcha(): void {
    if (typeof grecaptcha !== 'undefined' && grecaptcha.render) {
      try {
        this.recaptchaWidgetId = grecaptcha.render('recaptcha-container', {
          sitekey: this.RECAPTCHA_SITE_KEY,
          callback: (response: string) => {
            this.ngZone.run(() => {
              this.captchaResolved = true;
              this.errorMessage = '';
            });
          },
          'expired-callback': () => {
            this.ngZone.run(() => {
              this.captchaResolved = false;
            });
          },
          'error-callback': () => {
            this.ngZone.run(() => {
              this.captchaResolved = false;
              this.errorMessage = 'reCAPTCHA encountered an error. Please try again.';
            });
          },
          theme: 'light',
          size: 'normal'
        });
      } catch (e) {
        // Widget may already be rendered — safe to ignore
        console.warn('reCAPTCHA render warning:', e);
      }
    } else {
      // Script not loaded yet, retry after a short delay
      setTimeout(() => this.renderRecaptcha(), 300);
    }
  }

  /**
   * Resets the reCAPTCHA widget for a fresh attempt.
   */
  resetRecaptcha(): void {
    if (typeof grecaptcha !== 'undefined' && this.recaptchaWidgetId !== null) {
      grecaptcha.reset(this.recaptchaWidgetId);
      this.captchaResolved = false;
    }
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.loginForm.invalid) {
      return;
    }

    // 1. Validate reCAPTCHA
    if (!this.captchaResolved) {
      this.errorMessage = 'Please complete the reCAPTCHA verification.';
      return;
    }

    const { email, password } = this.loginForm.value;

    // 2. Validate Static Demo Credentials
    if (email === this.demoEmail && password === this.demoPassword) {
      this.isLoading = true;
      setTimeout(() => {
        const mockSession = {
          _id: 'demo_user_id',
          name: 'Demo Administrator',
          email: this.demoEmail,
          role: 'admin' as const,
          token: 'demo-jwt-token-string-987654321'
        };

        // Save session locally
        localStorage.setItem('school_mgmt_token', mockSession.token);
        localStorage.setItem('school_mgmt_user', JSON.stringify(mockSession));
        
        // Update auth service state
        this.authService.currentUser.set(mockSession);

        this.isLoading = false;
        // Redirect to dashboard
        this.router.navigate(['/dashboard']);
      }, 1000);
    } else {
      this.errorMessage = 'Invalid email or password. Please use the static demo credentials.';
      // Reset captcha for security
      this.resetRecaptcha();
    }
  }
}
