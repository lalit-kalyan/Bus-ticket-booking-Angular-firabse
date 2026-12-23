import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FirebaseService, Bus } from '../../../services/firebase.service';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-edit-bus',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LucideAngularModule],
  templateUrl: './edit-bus.component.html',
  styleUrl: './edit-bus.component.scss'
})
export class EditBusComponent implements OnInit {

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  router = inject(Router);
  private firebaseService = inject(FirebaseService);
  private toastr = inject(ToastrService);

  busForm: FormGroup;
  busId: string | null = null;
  isLoading = false;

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
    });
  }

  ngOnInit() {
    // Method 1: Router State se data lena (Recommended)
    const state = history.state;
    if (state && state.bus) {
      this.busId = state.bus.id;
      this.busForm.patchValue(state.bus);
    } else {
      // Agar state na ho toh home pe bhej do
      this.router.navigate(['/corporate-dashboard']);
    }
  }

  async updateBus() {
    if (this.busForm.invalid || !this.busId) return;

    this.isLoading = true;

    try {
      await this.firebaseService.updateBus(this.busId, this.busForm.value);
      this.toastr.success('Bus updated successfully!', 'Success');
      this.router.navigate(['/corporate-dashboard']);
    } catch (error) {
      this.toastr.error('Failed to update bus', 'Error');
    } finally {
      this.isLoading = false;
    }
  }

}
