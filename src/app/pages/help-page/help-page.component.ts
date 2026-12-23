import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { RouterLink } from '@angular/router';
import { BusFront, Headphones, User, ChevronDown, LogOut, UserCheck, Ticket, Heart } from 'lucide-angular';

@Component({
  selector: 'app-help-page',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, RouterLink],
  templateUrl: './help-page.component.html',
  styleUrl: './help-page.component.scss'
})
export class HelpPageComponent {
  readonly Headphones = Headphones;

}
