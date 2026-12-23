import { Component, OnInit, inject } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { FirebaseService } from '../../../services/firebase.service';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './my-bookings.component.html',
  styleUrl: './my-bookings.component.scss'
})
export class MyBookingsComponent implements OnInit {

  private auth = inject(Auth);
  private firebaseService = inject(FirebaseService);

  bookings: any[] = [];
  loading = true;

  ngOnInit() {
    const user = this.auth.currentUser;
    if (user) {
      this.firebaseService.getUserBookings(user.uid).subscribe({
        next: (data) => {
          this.bookings = data;
          this.loading = false;
        },
        error: () => this.loading = false
      });
    }
  }

}
