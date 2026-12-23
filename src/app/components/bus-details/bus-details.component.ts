import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-bus-details',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './bus-details.component.html',
  styleUrl: './bus-details.component.scss'
})
export class BusDetailsComponent {
  private router = inject(Router);
  bus: any = null;

  ngOnInit() {
    const state = history.state;
    if (state && state.bus) {
      this.bus = state.bus;
    } else {
      this.router.navigate(['/']);
    }
  }

  goToSeatSelection() {
    this.router.navigate(['/seat-selection'], { 
      state: { bus: this.bus } 
    });
  }

}
