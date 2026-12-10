import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';
import { User } from '../models/user';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-register',
  templateUrl: './register.html',
})
export class Register {
  public formError = '';

  credentials = {
    name: '',
    email: '',
    password: ''
  };

  constructor(
    private router: Router,
    private authenticationService: Authentication
  ) { }

  public onRegisterSubmit(): void {
    this.formError = '';
    if (!this.credentials.name || !this.credentials.email || !this.credentials.password) {
      this.formError = 'All fields are required, please try again';
      return;
    }

    const newUser = {
      name: this.credentials.name,
      email: this.credentials.email
    } as User;

    this.authenticationService.register(newUser, this.credentials.password)
      .subscribe({
        next: () => this.router.navigate(['']),
        error: (error) => {
          const message = error.error && typeof error.error.message === 'string'
            ? error.error.message
            : '';
          this.formError = message || 'Registration failed. Please try again.';
        }
      });
  }
}
