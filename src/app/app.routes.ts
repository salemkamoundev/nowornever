import { Routes } from '@angular/router';
import { LandingPageComponent } from './features/landing-page/landing-page.component';
import { ProfileSetupComponent } from './features/profile-setup/profile-setup.component';
import { RadarViewComponent } from './features/radar-view/radar-view.component';
import { ChatRoomComponent } from './features/chat-room/chat-room.component';
import { TooLateComponent } from './features/too-late/too-late.component';
import { authGuard } from './core/guards/auth.guard';
import { timeGuard } from './core/guards/time.guard';

export const routes: Routes = [
  { 
    path: '', 
    component: LandingPageComponent 
  },
  { 
    path: 'setup', 
    component: ProfileSetupComponent, 
    canActivate: [authGuard, timeGuard] 
  },
  { 
    path: 'radar', 
    component: RadarViewComponent, 
    canActivate: [authGuard, timeGuard] 
  },
  { 
    path: 'chat/:id', 
    component: ChatRoomComponent, 
    canActivate: [authGuard, timeGuard] 
  },
  { 
    path: 'too-late', 
    component: TooLateComponent 
  },
  { 
    path: '**', 
    redirectTo: '' 
  }
];
