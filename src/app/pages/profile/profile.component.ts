import { Component, OnInit, inject } from '@angular/core';
import { AuthService, UserData } from '../../services/auth/auth.service';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, User, PencilIcon } from 'lucide-angular';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, RouterLink],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {

  private authService = inject(AuthService);

  user: UserData | null = null;
  loading = true;
  userIcon = User;
  editIcon = PencilIcon

  ngOnInit() {
    this.authService.getCurrentUserData().then(userData => {
      this.user = userData;
      this.loading = false;
    });
    console.log(this.user)
  }

}
