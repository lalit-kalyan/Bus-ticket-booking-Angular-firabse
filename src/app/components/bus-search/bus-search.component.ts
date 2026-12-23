import { Component, inject, OnInit, signal } from '@angular/core';
import { City, cityList } from '../../utiliy/city-list';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Bus, LucideAngularModule, Search, MapPin } from "lucide-angular";
import { Router } from '@angular/router';
import { BusService } from '../../services/bus/bus.service';

@Component({
  selector: 'app-bus-search',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, FormsModule, LucideAngularModule, ReactiveFormsModule],
  templateUrl: './bus-search.component.html',
  styleUrl: './bus-search.component.scss'
})
export class BusSearchComponent implements OnInit {

  private busSearchService = inject(BusService);

  searchForm: FormGroup;
  minDate: string = '';

  busIcon = MapPin
  searchIcon = Search

  cities = cityList;

  constructor(private fb: FormBuilder, private router: Router) {
    this.searchForm = this.fb.group({
      from: ['',],
      to: [''],
      journeyDate: ['']
    });
  }

  ngOnInit() {
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0]; // Aaj ki date se start
  }

  onSearch() {
    if (this.searchForm.valid) {
      const { from, to, journeyDate } = this.searchForm.value;

      // Future mein bus search logic yahan aayega
      console.log('Searching buses from', from, 'to', to, 'on', journeyDate);

      const criteria = this.searchForm.value;
      this.busSearchService.setSearchCriteria(criteria)

    }
  }

}
