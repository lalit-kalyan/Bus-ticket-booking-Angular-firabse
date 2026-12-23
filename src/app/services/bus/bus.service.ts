import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Bus } from '../firebase.service';

export interface SearchCriteria {
  from: string;
  to: string;
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class BusService {

  private searchCriteria = new BehaviorSubject<SearchCriteria | null>(null);
  private buses = new BehaviorSubject<Bus[]>([]);

  searchCriteria$ = this.searchCriteria.asObservable();
  buses$ = this.buses.asObservable();

  setSearchCriteria(criteria: SearchCriteria) {
    this.searchCriteria.next(criteria);
  }

  setBuses(buses: Bus[]) {
    this.buses.next(buses);
  }

  constructor() { }
}
