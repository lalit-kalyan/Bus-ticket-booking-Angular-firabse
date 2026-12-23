import { Component, OnInit, inject } from '@angular/core';
import { FirebaseService } from '../../services/firebase.service';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { Router } from '@angular/router';

// Component mein inject karo


@Component({
  selector: 'app-popular-cities',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './popular-cities.component.html',
})
export class PopularCitiesComponent implements OnInit {

  private firebaseService = inject(FirebaseService);
  private router = inject(Router);

  popularCities = [
    { code: 'DEL', name: 'Delhi', icon: 'images/delhi.png' },
    { code: 'MUM', name: 'Mumbai', icon: 'images/mumbai.png' },
    { code: 'BLR', name: 'Bangalore', icon: 'images/bangalore.png' },
    { code: 'HYD', name: 'Hyderabad', icon: 'images/hyderabad.png' },
    { code: 'CHN', name: 'Chennai', icon: 'images/chennai.png' },
    { code: 'KOL', name: 'Kolkata', icon: 'images/kolkata.png' },
  ];

  cityBuses: { [key: string]: any[] } = {};
  loading = true;

  ngOnInit() {
    this.loadAllCityBuses();
  }

  loadAllCityBuses() {
    let completed = 0;
    const total = this.popularCities.length;

    this.popularCities.forEach(city => {
      this.firebaseService.getBusesByFromCity(city.code, 10).subscribe({
        next: (buses) => {
          this.cityBuses[city.code] = buses;
          completed++;
          if (completed === total) {
            this.loading = false;
          }
        },
        error: () => {
          this.cityBuses[city.code] = [];
          completed++;
          if (completed === total) this.loading = false;
        }
      });
    });
  }

  // Method
  viewBusDetails(bus: any) {
    this.router.navigate(['/bus-details'], {
      state: { bus: bus }
    });
  }
}