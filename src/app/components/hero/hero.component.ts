import { Component, ChangeDetectionStrategy, ViewChild, ElementRef, AfterViewInit, OnDestroy, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MagneticDirective } from '../../directives/magnetic.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [MagneticDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  @ViewChild('starfield') canvasRef!: ElementRef<HTMLCanvasElement>;
  
  typedText = signal('');
  private fullText = '.NET Full Stack Developer';
  private typingTimer: any;
  private animationId: number = 0;
  
  private platformId = inject(PLATFORM_ID);

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initStarfield();
      this.startTypewriter();
    }
  }

  ngOnDestroy() {
    if (this.typingTimer) clearTimeout(this.typingTimer);
    if (this.animationId && isPlatformBrowser(this.platformId)) {
      cancelAnimationFrame(this.animationId);
    }
  }

  private startTypewriter() {
    let i = 0;
    const type = () => {
      if (i < this.fullText.length) {
        this.typedText.update(text => text + this.fullText.charAt(i));
        i++;
        this.typingTimer = setTimeout(type, 100 + Math.random() * 50);
      }
    };
    // Delay start for 1.5s
    this.typingTimer = setTimeout(type, 1500);
  }

  private initStarfield() {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d')!;
    
    // Resize handler
    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    // Star configuration
    const stars: {x: number, y: number, radius: number, speed: number, alpha: number}[] = [];
    const numStars = window.matchMedia('(max-width: 768px)').matches ? 100 : 250;

    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            speed: Math.random() * 0.5 + 0.1,
            alpha: Math.random()
        });
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Animation loop
    const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';

        stars.forEach(star => {
            if (!prefersReducedMotion) {
                // Move stars upwards
                star.y -= star.speed;
                // Reset to bottom if off top
                if (star.y < 0) {
                    star.y = canvas.height;
                    star.x = Math.random() * canvas.width;
                }
                
                // Twinkle
                star.alpha += (Math.random() - 0.5) * 0.1;
                star.alpha = Math.max(0.1, Math.min(1, star.alpha));
            }

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            // Some gold, some cyan, mostly white/dark
            const colorRoll = Math.random();
            if (colorRoll > 0.98) {
                ctx.fillStyle = isLight ? `rgba(217, 119, 6, ${star.alpha})` : `rgba(255, 184, 48, ${star.alpha})`; // Gold
            } else if (colorRoll > 0.95) {
                ctx.fillStyle = isLight ? `rgba(2, 132, 199, ${star.alpha})` : `rgba(0, 229, 255, ${star.alpha})`; // Cyan
            } else {
                ctx.fillStyle = isLight ? `rgba(15, 23, 42, ${star.alpha})` : `rgba(255, 255, 255, ${star.alpha})`; // Dark / White
            }
            ctx.fill();
        });

        this.animationId = requestAnimationFrame(render);
    };
    render();
  }
}
