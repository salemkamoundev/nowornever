import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <main class="min-h-screen w-full bg-night-900 text-white relative overflow-hidden font-sans selection:bg-neon-purple selection:text-white">
      
      <div class="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-neon-purple/20 rounded-full blur-[120px] pointer-events-none z-0 mix-blend-screen"></div>
      <div class="fixed bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none z-0 mix-blend-screen"></div>

      <div class="relative z-10 h-full">
        <router-outlet></router-outlet>
      </div>
    </main>
  `,
  styles: []
})
export class AppComponent {
  title = 'NowOrNever';
}
