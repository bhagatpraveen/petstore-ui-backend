import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  username = '';
  password = '';
  confirmPassword = '';
  role = 'user';
  errorMessage = '';
  successMessage = '';
  isLoading = false;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    // Validation
    if (!this.username || !this.password) {
      this.errorMessage = 'Please enter username and password';
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    this.isLoading = true;

    const registerData = {
      username: this.username,
      password: this.password,
      role: this.role,
    };

    this.http.post('http://localhost:3000/auth/register', registerData).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        this.successMessage = `User "${response.user.username}" created successfully!`;
        
        // Reset form
        setTimeout(() => {
          this.username = '';
          this.password = '';
          this.confirmPassword = '';
          this.role = 'user';
          this.successMessage = '';
        }, 2000);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Registration failed';
      },
    });
  }
}

