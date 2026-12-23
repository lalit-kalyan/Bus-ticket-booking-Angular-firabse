import { Component } from '@angular/core';
import { NavbarComponent } from "../../components/navbar/navbar.component";
import { BusSearchComponent } from "../../components/bus-search/bus-search.component";
import { BusListComponent } from '../../components/bus-list/bus-list.component';
import { PopularCitiesComponent } from '../../components/popular-cities/popular-cities.component';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ BusSearchComponent, BusListComponent, PopularCitiesComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
