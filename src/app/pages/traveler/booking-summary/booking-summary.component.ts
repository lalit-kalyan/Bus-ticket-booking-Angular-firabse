import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { FirebaseService } from '../../../services/firebase.service';
import { ToastrService } from 'ngx-toastr';
import { Auth } from '@angular/fire/auth';

@Component({
  selector: 'app-booking-summary',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './booking-summary.component.html',
  styleUrl: './booking-summary.component.scss'
})
export class BookingSummaryComponent {
  private router = inject(Router);
  private firebaseService = inject(FirebaseService);
  private toastr = inject(ToastrService);
  private auth = inject(Auth);                    // ← Ye add karo
  

  bookingData: any = null;
  isLoading = false;

  ngOnInit() {
    const state = history.state;

    if (state && state.bus && state.passengers) {
      this.bookingData = state;
    } else {
      this.router.navigate(['/']);
    }
  }


  async confirmBooking() {
    this.isLoading = true;
    try {
      const currentUser = this.auth.currentUser;
      const booking = {
        userId: currentUser?.uid || null,
        busId: this.bookingData.bus.id || null,
        busName: this.bookingData.bus.name,
        from: this.bookingData.bus.from,
        to: this.bookingData.bus.to,
        date: this.bookingData.bus.date,
        departureTime: this.bookingData.bus.departureTime,
        passengers: this.bookingData.passengers,
        totalAmount: this.bookingData.totalPrice,
        status: 'Confirmed',
        createdAt: new Date()
      };

      // Firestore mein save karo
      await this.firebaseService.createBooking(booking);

      this.toastr.success('Booking Confirmed Successfully!', 'Success');
      
      // My Bookings page pe bhej do (baad mein banaenge)
      this.router.navigate(['/my-bookings']);

    } catch (error) {
      this.toastr.error('Something went wrong. Please try again.', 'Error');
      console.error(error);
    } finally {
      this.isLoading = false;
    }
  }

}
