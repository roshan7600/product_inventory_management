import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css']
})
export class SignInComponent {
  errorMessage: string = '';
  successMessage: string = ''; // New variable to hold success message

  constructor(private authService: AuthService, private router: Router) { }

  onLogin(form: any): void {
    if (form.valid) {
      this.authService.login(form.value.email, form.value.password).subscribe(
        (isAuthenticated) => {
          if (isAuthenticated) {
            this.errorMessage = ''; // Clear error message
            this.successMessage = 'Login successful! Redirecting to inventory...'; // Set success message
            setTimeout(() => {
              this.router.navigate(['/inventory']); // Redirect to inventory after 2 seconds
            }, 2000); // Optional: Delay the redirect for 2 seconds to show the success message
          } else {
            this.successMessage = ''; // Clear success message
            this.errorMessage = 'Invalid email or password. Please try again.';
          }
        },
        (error) => {
          this.successMessage = ''; // Clear success message
          this.errorMessage = 'An error occurred during login. Please try again.';
          console.error(error);
        }
      );
    } else {
      this.errorMessage = 'Please fill out all required fields.';
      this.successMessage = ''; // Clear success message
    }
  }

  navigateToRegister() {
    this.router.navigate(['/register']); // Redirect to Register page
  }
}
