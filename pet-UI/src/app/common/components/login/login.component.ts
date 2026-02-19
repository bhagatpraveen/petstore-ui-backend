import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

// Angular Material Imports
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTooltipModule } from '@angular/material/tooltip';

// Services
import { AuthService } from '../../services/auth.service'
import { SnackbarService } from '../../services/snackbar.service'

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatCheckboxModule,
    MatTooltipModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  username: string = '';
  password: string = '';
  isLoading: boolean = false;
  hidePassword: boolean = true;
  

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackbar: SnackbarService
  ) {}

  ngOnInit(): void {
    // Check if user is already logged in
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
      return;
    }

    // Load saved username if remember me was checked
    this.loadSavedCredentials();
  }

  /**
   * Load saved username from localStorage
   */
  private loadSavedCredentials(): void {
    try {
      const savedUsername = localStorage.getItem('savedUsername');
      if (savedUsername) {
        this.username = savedUsername;
        
      }
    } catch (error) {
      console.error('Error loading saved credentials:', error);
    }
  }

  /**
   * Handle form submission
   */
  onSubmit(): void {
    // Validate form
    if (!this.username?.trim() || !this.password?.trim()) {
      this.snackbar.warning('Please enter both username and password');
      return;
    }

    this.isLoading = true;

    this.authService.login(this.username.trim(), this.password).subscribe({
      next: (response) => {
        // Handle remember me
        
        
        this.snackbar.success('Login successful! Redirecting...', 2000);
        
        // Small delay to show success message
        setTimeout(() => {
          this.isLoading = false;
          this.router.navigate(['/dashboard']);
        }, 1500);
      },
      error: (error) => {
        this.isLoading = false;
        
        // Handle different error types
        const errorMessage = this.getErrorMessage(error);
        this.snackbar.error(errorMessage, 5000);
        
        // Clear password field on error
        this.password = '';
      }
    });
  }


  /**
   * Get appropriate error message based on error type
   */
  private getErrorMessage(error: any): string {
    if (error.status === 401) {
      return 'Invalid username or password';
    } else if (error.status === 404) {
      return 'User not found';
    } else if (error.status === 500) {
      return 'Server error. Please try again later.';
    } else if (error.error?.message) {
      return error.error.message;
    } else if (error.message) {
      return error.message;
    }
    return 'An unexpected error occurred. Please try again.';
  }

  /**
   * Handle forgot password click
   */
  forgotPassword(event: Event): void {
    event.preventDefault();
    this.snackbar.info('Please contact support to reset your password', 5000);
    // You can also navigate to forgot password page
    // this.router.navigate(['/forgot-password']);
  }

  /**
   * Clear the login form
   */
  clearForm(form: NgForm): void {
    form.resetForm();
    this.username = '';
    this.password = '';
    this.hidePassword = true;
    this.snackbar.info('Form cleared');
  }

  /**
   * Toggle password visibility
   */
  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

  /**
   * Check if form is valid
   */
  isFormValid(form: NgForm): any {
    return form.valid && !!this.username?.trim() && !!this.password?.trim();
  }
}