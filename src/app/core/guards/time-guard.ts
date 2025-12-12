import { CanActivateFn } from '@angular/router';

export const timeGuard: CanActivateFn = (route, state) => {
  return true;
};
