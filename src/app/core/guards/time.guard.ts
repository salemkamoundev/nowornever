import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const timeGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const now = new Date();
  
  // Si il est entre 6h00 et 18h00 (exemple), on redirige
  // Pour le test, on retourne true
  console.log('TimeGuard checking...');
  
  // Exemple de logique : si on est après 6h du mat -> redirection
  // if (now.getHours() >= 6 && now.getHours() < 18) {
  //   return router.createUrlTree(['/too-late']);
  // }
  
  return true;
};
