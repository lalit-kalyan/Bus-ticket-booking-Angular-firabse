import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Bus, FirebaseService } from '../../../services/firebase.service';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, User } from 'lucide-angular';

@Component({
  selector: 'app-seat-selection',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './seat-selection.component.html',
  styleUrl: './seat-selection.component.scss'
})
export class SeatSelectionComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private firebaseService = inject(FirebaseService);

  selectedBus: Bus | null = null;
  selectedSeats: number[] = [];
  bookedSeats: number[] = [];           // ← Naya
  seatLayout: number[][] = [];
  user = User;

  ngOnInit() {
    // Best way - history.state use karo
    const state = history.state;
    console.log(state)

    if (state && state.bus) {
      this.selectedBus = state.bus;
      this.generateSeatLayout();
      this.loadBookedSeats();
    } else {
      // Agar bus data nahi mila toh home pe bhej do
      alert("Please select a bus from the list");
      this.router.navigate(['/']);
    }
  }
  async loadBookedSeats() {
    if (!this.selectedBus?.id) return;

    try {
      this.bookedSeats = await this.firebaseService.getBookedSeats(
        this.selectedBus.id, 
        this.selectedBus.date
      );
    } catch (error) {
      console.error("Error fetching booked seats:", error);
    }
  }

  generateSeatLayout() {
  if (!this.selectedBus) return;

  const type = this.selectedBus.type.toLowerCase();

  if (type.includes('sleeper')) {
    // Sleeper Layout (Lower + Upper)
    this.seatLayout = this.getSleeperLayout();
  } 
  else if (type.includes('semi')) {
    // Semi-Sleeper
    this.seatLayout = this.getSemiSleeperLayout();
  } 
  else {
    // Normal 2x2 Layout
    this.seatLayout = this.getNormalLayout();
  }
  }


  // Normal 2x2 Layout
getNormalLayout(): number[][] {
  return [
    [1, 2, 0, 3, 4],
    [5, 6, 0, 7, 8],
    [9, 10, 0, 11, 12],
    [13, 14, 0, 15, 16],
    [17, 18, 0, 19, 20],
    [21, 22, 0, 23, 24],
    [25, 26, 0, 27, 28],
    [29, 30, 0, 31, 32],
  ];
}

// Sleeper Layout (Lower + Upper)
getSleeperLayout(): number[][] {
  return [
    [1, 2, 0, 3],     // Lower
    [4, 5, 0, 6],
    [7, 8, 0, 9],
    [10, 11, 0, 12],
    [13, 14, 0, 15],  // Upper
    [16, 17, 0, 18],
    [19, 20, 0, 21],
    [22, 23, 0, 24],
  ];
}

// Semi-Sleeper Layout
getSemiSleeperLayout(): number[][] {
  return [
    [1, 2, 0, 3, 4],
    [5, 6, 0, 7, 8],
    [9, 10, 0, 11, 12],
    [13, 14, 0, 15, 16],
    [17, 18, 0, 19, 20],
  ];
}


toggleSeat(seatNumber: number) {
    if (seatNumber === 0) return;

    // Agar seat already booked hai toh select mat hone do
    if (this.bookedSeats.includes(seatNumber)) {
      return;
    }

    const index = this.selectedSeats.indexOf(seatNumber);
    if (index === -1) {
      this.selectedSeats.push(seatNumber);
    } else {
      this.selectedSeats.splice(index, 1);
    }
  }

  isSeatSelected(seatNumber: number): boolean {
    return this.selectedSeats.includes(seatNumber);
  }
  isSeatBooked(seatNumber: number): boolean {
    return this.bookedSeats.includes(seatNumber);
  }
  getTotalPrice(): number {
    if (!this.selectedBus) return 0;
    return this.selectedSeats.length * this.selectedBus.price;
  }

  proceedToBook() {
    if (this.selectedSeats.length === 0) {
      alert("Please select at least one seat");
      return;
    }

    // Yahan aage booking page pe le ja sakte hain
    console.log("Selected Seats:", this.selectedSeats);
    console.log("Total Price:", this.getTotalPrice());

    this.router.navigate(['/passenger-details'], {
      state: {
        bus: this.selectedBus,
        selectedSeats: this.selectedSeats,
        totalPrice: this.getTotalPrice()
      }
    });

  }



}
