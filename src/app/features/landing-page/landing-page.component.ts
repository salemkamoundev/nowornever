import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss'
})
export class LandingPageComponent implements OnInit, OnDestroy {
  
  // Signal pour la gestion réactive du temps
  timeLeft = signal<string>('00:00:00');
  private timerSub?: Subscription;

  ngOnInit(): void {
    this.startCountdown();
  }

  ngOnDestroy(): void {
    if (this.timerSub) this.timerSub.unsubscribe();
  }

  private startCountdown() {
    this.updateTimer();
    this.timerSub = interval(1000).subscribe(() => {
      this.updateTimer();
    });
  }

  private updateTimer() {
    const now = new Date();
    let target = new Date();
    
    // Le Wipe est fixé à 06:00 AM
    target.setHours(6, 0, 0, 0);

    // Si il est déjà passé 6h, on vise 6h demain matin
    if (now.getHours() >= 6) {
      target.setDate(target.getDate() + 1);
    }

    const diff = target.getTime() - now.getTime();

    if (diff <= 0) {
      this.timeLeft.set('WIPING...');
      return;
    }

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const pad = (n: number) => n < 10 ? '0' + n : n;
    this.timeLeft.set(`${pad(hours)}:${pad(minutes)}:${pad(seconds)}`);
  }
}
