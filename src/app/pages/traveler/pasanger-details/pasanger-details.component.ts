import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { Router } from '@angular/router';

interface Passenger {
  seatNumber: number;
  name: string;
  age: number | null;
  gender: string;
}

@Component({
  selector: 'app-pasanger-details',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './pasanger-details.component.html',
  styleUrl: './pasanger-details.component.scss'
})
export class PasangerDetailsComponent {
  private router = inject(Router);

  selectedBus: any = null;
  selectedSeats: number[] = [];
  passengers: Passenger[] = [];


  ngOnInit() {
    const state = history.state;

    if (state && state.bus && state.selectedSeats) {
      this.selectedBus = state.bus;
      this.selectedSeats = state.selectedSeats;

      // Har selected seat ke liye ek passenger object banao
      this.passengers = this.selectedSeats.map(seat => ({
        seatNumber: seat,
        name: '',
        age: null,
        gender: 'Male'
      }));
    } else {
      this.router.navigate(['/']);
    }
  }

  updatePassenger(index: number, field: string, value: any) {
    (this.passengers[index] as any)[field] = value;
  }

  isFormValid(): boolean {
    return this.passengers.every(p => p.name.trim() !== '' && p.age && p.age > 0);
  }

  proceedToSummary() {
    if (!this.isFormValid()) {
      alert("Please fill all passenger details correctly");
      return;
    }

    this.router.navigate(['/booking-summary'], {
      state: {
        bus: this.selectedBus,
        selectedSeats: this.selectedSeats,
        passengers: this.passengers,
        totalPrice: this.selectedBus.price * this.selectedSeats.length
      }
    });
  }

}
