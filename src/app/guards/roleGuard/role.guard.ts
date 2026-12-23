import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { map, take, switchMap } from 'rxjs/operators';
import { from, of } from 'rxjs';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Route mein allowed roles lena
  const allowedRoles: string[] = route.data?.['roles'] || [];

  return authService.authState.pipe(
    take(1),
    switchMap(user => {
      if (!user) {
        router.navigate(['/login']);
        return of(false);
      }

      return from(authService.getCurrentUserData()).pipe(
        map((userData: any) => {
          if (!userData) {
            router.navigate(['/login']);
            return false;
          }

          const userRole = userData.userType; // 'traveler' ya 'corporator'

          if (allowedRoles.length === 0 || allowedRoles.includes(userRole)) {
            return true; // Access allowed
          } else {
            // Role match nahi karta toh home pe bhej do
            router.navigate(['/']);
            return false;
          }
        })
      );
    })
  );
};
