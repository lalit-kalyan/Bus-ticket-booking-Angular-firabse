import { Component, inject } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { BusFront, Headphones, User, ChevronDown, LogOut, UserCheck, Ticket, Heart } from 'lucide-angular';
import { AuthService, UserData } from '../../services/auth/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [LucideAngularModule , RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  readonly BusFront = BusFront;
  readonly Headphones = Headphones;
  readonly User = User;
  readonly userCircle = UserCheck
  readonly ticket = Ticket;
  readonly heart = Heart
  readonly logoutIcon = LogOut;
  readonly chevrondown = ChevronDown;


  private authService = inject(AuthService);
  private router = inject(Router);

  currentUser: UserData | null = null;
  isLoggedIn = false

  constructor() {
    this.authService.authState.subscribe(async user => {
      if (user) {
        this.isLoggedIn = true;
        this.currentUser = await this.authService.getCurrentUserData();
      } else {
        this.isLoggedIn = false;
        this.currentUser = null;
      }
    });
  }

  async logout() {
    await this.authService.logout();
    this.router.navigate(['/']);
  }

}
