import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth/auth.service';

import { ToastrService } from 'ngx-toastr';
import { LucideAngularModule, LogIn, Eye, EyeOff } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastr = inject(ToastrService);

  loginIcon = LogIn;
  passwordIcon: any = Eye

  loginForm: FormGroup;
  isLoading = false;
  showPassword = false;


  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  async onLogin() {
    if (this.loginForm.invalid) {
      return;
    }

    this.isLoading = true;

    try {
      const { email, password } = this.loginForm.value;

      await this.authService.login(email, password);

      this.toastr.success('Login Successful!', 'Welcome Back');

      this.router.navigate(['/']);

    } catch (error) {
      // Error already handled in AuthService
    } finally {
      this.isLoading = false;
    }

  }

  togglePassword() {
    this.showPassword = !this.showPassword;
    this.passwordIcon = this.showPassword ? EyeOff : Eye;
  }

}
