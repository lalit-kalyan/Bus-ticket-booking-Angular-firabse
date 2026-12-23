import { Component, inject } from '@angular/core';
import { FirebaseService } from '../../services/firebase.service';
import { Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { LucideAngularModule, UserPlus } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastr = inject(ToastrService);

  userPlus = UserPlus;

  registerForm: FormGroup;
  isLoading = false;

  userTypes = [
    { value: 'traveler', label: 'Traveler (Passenger)' },
    { value: 'corporator', label: 'Corporator (Bus Operator)' },
  ];

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      userType: ['traveler', Validators.required],
    });
  }

  async onRegister() {
    console.log(this.registerForm.value);
    if (this.registerForm.invalid) return;

    this.isLoading = true;

    try {
      const { name, email, mobile, password, userType } =
        this.registerForm.value;

      await this.authService.register(name, email, mobile, password, userType);
      this.toastr.success(
        'Registration successful! Welcome to redBus',
        'Success',
      );

      // this.router.navigate(['/']);
    } catch (error) {
      // Error already handled in service
    } finally {
      this.isLoading = false;
    }
  }
}
