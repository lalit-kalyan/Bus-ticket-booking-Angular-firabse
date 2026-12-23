import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { LucideAngularModule, Bus, PlusIcon } from 'lucide-angular';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { ToastrService } from 'ngx-toastr';
import { City, FirebaseService } from '../../../services/firebase.service';
import { cityList } from '../../../utiliy/city-list';
import { Auth } from '@angular/fire/auth';


@Component({
  selector: 'app-add-bus',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAngularModule,
    ToastrModule
  ],
  templateUrl: './add-bus.component.html',
  styleUrl: './add-bus.component.scss',
})
export class AddBusComponent {

  private fb = inject(FormBuilder);
  private firebaseService = inject(FirebaseService)
  private toastr = inject(ToastrService)
  private auth = inject(Auth);

  // icons
  bus = Bus;
  plusIcon = PlusIcon

  busForm!: FormGroup;
  cities: City[] = cityList

  busTypes = ['AC', 'Non-AC', 'Sleeper', 'Semi-Sleeper', 'Luxury'];




  constructor() {
    this.busForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      from: ['', Validators.required],
      to: ['', Validators.required],
      date: ['', Validators.required],
      departureTime: ['', Validators.required],
      arrivalTime: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(100)]],
      seatsAvailable: [0, [Validators.required, Validators.min(1)]],
      type: ['AC', Validators.required]
    })

  }

  async onSubmit() {

    if (this.busForm.invalid) {
      this.toastr.error('Please fill all required fields correctly', 'Invalid Form');
      this.markAllAsTouched();
      return;
    }

    try {
      const currentUser = this.auth.currentUser;
      const busData = {
        ...this.busForm.value,
        userId: currentUser?.uid || null,        // ← Ye line add karo
        createdAt: new Date()
      };

      const busId = await this.firebaseService.addBus(busData)

      this.toastr.success(`Bus "${busData.name}" added successfully!`, 'Success');
      this.resetForm();
    } catch (error) {
      this.toastr.error('Failed to add bus. Please try again.', 'Error');
      console.error(error);
    }

  }

  resetForm() {
    this.busForm.reset({
      name: '',
      from: '',
      to: '',
      date: '',
      departureTime: '',
      arrivalTime: '',
      price: 0,
      seatsAvailable: 0,
      type: 'AC'
    });
  }

  markAllAsTouched() {
    Object.keys(this.busForm.controls).forEach(key => {
      this.busForm.get(key)?.markAsTouched();
    });
  }

  hasError(controlName: string, errorName: string): boolean {
    const control = this.busForm.get(controlName);
    return !!(control?.hasError(errorName) && control?.touched);
  }

}
