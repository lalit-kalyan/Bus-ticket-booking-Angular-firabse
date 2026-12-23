import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { map, take, switchMap, from, of } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.authState.pipe(
    take(1),
    switchMap(user => {
      if (!user) {
        router.navigate(['/login']);
        return of(false);
      }
      
      return from(authService.getCurrentUserData()).pipe(
        map(userData => {
          if (!userData) {
            router.navigate(['/login']);
            return false;
          }
          return true;
        })
      );
    })
  );
};
