import { Component, OnInit, inject } from '@angular/core';
import { FirebaseService, Bus } from '../../services/firebase.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { LucideAngularModule, Check, X, Pencil, RefreshCw } from 'lucide-angular';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './admin-dashboard.component.html',
})
export class AdminDashboardComponent implements OnInit {

  private firebaseService = inject(FirebaseService);
  private toastr = inject(ToastrService);

  buses: Bus[] = [];
  loading = true;
  editingBusId: string | null = null;
  editDate = '';

  // Icons
  readonly Check = Check;
  readonly X = X;
  readonly Pencil = Pencil;
  readonly RefreshCw = RefreshCw;

  ngOnInit() {
    this.loadAllBuses();
  }

  loadAllBuses() {
    this.loading = true;
    this.firebaseService.getBuses().subscribe({
      next: (data) => {
        this.buses = data;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  startEditDate(bus: Bus) {
    this.editingBusId = bus.id || null;
    this.editDate = bus.date;
  }

  async saveDate(bus: Bus) {
    if (!bus.id || !this.editDate) return;

    try {
      await this.firebaseService.updateBus(bus.id, { date: this.editDate });
      bus.date = this.editDate;
      this.editingBusId = null;
      this.toastr.success('Date updated successfully', 'Success');
    } catch (error) {
      this.toastr.error('Failed to update date', 'Error');
    }
  }

  cancelEdit() {
    this.editingBusId = null;
  }

  async deleteBus(bus: Bus) {
    if (!bus.id) return;
    if (!confirm(`Delete bus "${bus.name}"?`)) return;

    try {
      await this.firebaseService.deleteBus(bus.id);
      this.buses = this.buses.filter(b => b.id !== bus.id);
      this.toastr.success('Bus deleted', 'Success');
    } catch (error) {
      this.toastr.error('Failed to delete', 'Error');
    }
  }
}