#!/bin/bash

# Arrêter en cas d'erreur
set -e

GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}📡 Implémentation du Radar (Vue des profils)...${NC}"

# ==========================================
# 1. LOGIQUE TYPESCRIPT (Firestore Data)
# ==========================================
echo -e "${GREEN}🧠 Mise à jour du TypeScript (radar-view.component.ts)...${NC}"

cat <<'EOF' > src/app/features/radar-view/radar-view.component.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Firestore, collection, collectionData, query, where, orderBy } from '@angular/fire/firestore';
import { Auth, signOut } from '@angular/fire/auth';
import { Observable, map } from 'rxjs';

// Interface pour typer les données
interface UserProfile {
  uid: string;
  nickname: string;
  tagline: string;
  photoURL: string;
  gender: string;
  isActive: boolean;
}

@Component({
  selector: 'app-radar-view',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './radar-view.component.html',
  styles: []
})
export class RadarViewComponent implements OnInit {
  private firestore = inject(Firestore);
  private auth = inject(Auth);
  private router = inject(Router);

  users$: Observable<UserProfile[]> | undefined;
  currentUserId: string | undefined;

  ngOnInit() {
    this.currentUserId = this.auth.currentUser?.uid;
    this.loadUsers();
  }

  loadUsers() {
    const usersCollection = collection(this.firestore, 'users');
    
    // Requête : On prend les utilisateurs actifs
    // Note: Pour trier par 'createdAt', il faudrait un Index composite Firestore. 
    // Pour l'instant, on fait simple pour éviter l'erreur d'index.
    const q = query(
      usersCollection, 
      where('isActive', '==', true)
    );

    this.users$ = collectionData(q, { idField: 'uid' }) as Observable<UserProfile[]>;
    
    // Filtrage local pour exclure soi-même (plus simple que les règles complexes Firestore)
    this.users$ = this.users$.pipe(
      map(users => users.filter(u => u.uid !== this.currentUserId))
    );
  }

  async logout() {
    await signOut(this.auth);
    this.router.navigate(['/']);
  }

  openChat(targetUserId: string) {
    this.router.navigate(['/chat', targetUserId]);
  }
}
EOF

# ==========================================
# 2. DESIGN HTML (Grille Cartes Neon)
# ==========================================
echo -e "${GREEN}🎨 Mise à jour du HTML (radar-view.component.html)...${NC}"

cat <<'EOF' > src/app/features/radar-view/radar-view.component.html
<div class="min-h-screen pb-20 relative z-10">

  <header class="sticky top-0 z-50 glass-panel border-b border-white/5 px-6 py-4 flex justify-between items-center backdrop-blur-md">
    <div class="flex items-center gap-2">
      <div class="relative flex h-3 w-3">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
        <span class="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
      </div>
      <h1 class="text-xl font-bold tracking-tight text-white">Live Radar</h1>
    </div>
    
    <button (click)="logout()" class="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
      </svg>
    </button>
  </header>

  <div class="p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-fade-in-up">
    
    <div *ngFor="let user of users$ | async" 
         (click)="openChat(user.uid)"
         class="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-neon transition-all duration-300 border border-white/10 bg-night-800">
      
      <img [src]="user.photoURL" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Profile">
      
      <div class="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80"></div>

      <div class="absolute bottom-0 left-0 right-0 p-4">
        
        <p class="text-neon-pink text-xs font-bold uppercase tracking-widest mb-1 truncate">
          {{ user.tagline }}
        </p>

        <h3 class="text-white font-bold text-lg leading-tight flex items-center gap-2">
          {{ user.nickname }}
          <span class="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
        </h3>
        
        <div class="mt-3 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <span class="text-xs text-white bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
            Tap to chat
          </span>
        </div>
      </div>

    </div>

    <div *ngIf="(users$ | async)?.length === 0" class="col-span-full py-20 text-center flex flex-col items-center">
      <div class="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4 animate-pulse">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
        </svg>
      </div>
      <h3 class="text-xl text-white font-bold">It's quiet... too quiet.</h3>
      <p class="text-gray-400 mt-2 max-w-xs mx-auto">You are the first one here tonight. Wait a moment for others to join.</p>
    </div>

  </div>
</div>
EOF

echo -e "${GREEN}✅ Radar implémenté ! Relance 'ng serve' pour voir les profils.${NC}"