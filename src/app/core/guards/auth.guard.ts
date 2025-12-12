import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  // TODO: Connecter avec AuthService plus tard
  console.log('AuthGuard checking...');
  return true;
};
