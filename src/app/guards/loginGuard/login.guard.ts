import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { map, take } from 'rxjs';

export const loginGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router);
  return authService.authState.pipe(
    take(1),
    map(user => {
      if (user) {
        router.navigate(['/']);
        return false;
      }
      console.log('true')
      return true;
    })
  );
};
