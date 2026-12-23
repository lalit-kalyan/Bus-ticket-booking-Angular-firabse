import { Component, OnInit, inject } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { FirebaseService, Bus } from '../../../services/firebase.service';
import { CommonModule } from '@angular/common';
import { LucideAngularModule , Plus } from 'lucide-angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {

  private auth = inject(Auth);
  private firebaseService = inject(FirebaseService);
  private router = inject(Router);

  buses: Bus[] = [];
  loading = true;
  plus =Plus;

  ngOnInit() {
    const user = this.auth.currentUser;
    if (user) {
      this.firebaseService.getBusesByUser( user.uid).subscribe({
        next: (data) => {
          this.buses = data as Bus[];
          this.loading = false;
        },
        error: () => this.loading = false
      });
    }
  }

  async deleteBus(busId: string) {
    if (!confirm('Are you sure you want to delete this bus?')) return;

    try {
      await this.firebaseService.deleteBus(busId);
      this.buses = this.buses.filter(b => b.id !== busId);
      alert('Bus deleted successfully');
    } catch (error) {
      alert('Failed to delete bus');
    }
  }

  editBus(bus: Bus) {
    this.router.navigate(['/edit-bus', bus.id], { state: { bus } });
  }

}
