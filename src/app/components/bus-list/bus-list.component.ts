import { Component, inject, OnInit } from '@angular/core';
import { BusService } from '../../services/bus/bus.service';
import { Bus, FirebaseService } from '../../services/firebase.service';
import { ArrowRight, LucideAngularModule } from 'lucide-angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bus-list',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './bus-list.component.html',
  styleUrl: './bus-list.component.scss'
})
export class BusListComponent implements OnInit {

  private busSearchService = inject(BusService);
  private firebaseService = inject(FirebaseService);
  private router = inject(Router)

  buses: Bus[] = [];
  loading = false;
  searchCriteria: any = null;

  arrowRight = ArrowRight;

  ngOnInit() {
    this.busSearchService.searchCriteria$.subscribe(criteria => {
      if (criteria) {
        this.searchCriteria = criteria;
        this.searchBuses(criteria)
      }
    })
  }

  searchBuses(criteria: any) {

    this.loading = true;
    this.firebaseService.searchBuses(criteria.from, criteria.to, criteria.journeyDate).subscribe({
      next: (buses) => {
        this.buses = buses;
        this.loading = false;
      },
      error: () => this.loading = false
    })
  }
  selectBus(bus: Bus) {
    this.router.navigate(['/seat-selection'], {
      state: { bus: bus }
    });
  }
}
