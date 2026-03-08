import { Component, ChangeDetectionStrategy, ViewChildren, QueryList, ElementRef, AfterViewInit, OnDestroy, inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FloatingDirective } from '../../directives/floating.directive';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [FloatingDirective, ScrollRevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent implements AfterViewInit, OnDestroy {
  @ViewChildren('statCounter') counters!: QueryList<ElementRef<HTMLDivElement>>;
  
  private observer: IntersectionObserver | null = null;
  private platformId = inject(PLATFORM_ID);
  
  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initCounters();
    }
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  private initCounters() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLDivElement;
          const target = parseFloat(el.getAttribute('data-target') || '0');
          this.animateValue(el, 0, target, prefersReducedMotion ? 0 : 2000);
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    this.counters.forEach(counter => {
      this.observer?.observe(counter.nativeElement);
    });
  }

  private animateValue(obj: HTMLElement, start: number, end: number, duration: number) {
    if (duration === 0) {
      obj.innerHTML = end + (Number.isInteger(end) ? '+' : '');
      return;
    }

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = start + easeOut * (end - start);
      
      // Format: if it's a float target, keep 1 decimal, else integer
      const formatted = Number.isInteger(end) ? Math.floor(current) : current.toFixed(1);
      
      // Add '+' suffix if it reached end and it's 2.5 or 15 or 30
      obj.innerHTML = formatted + (progress === 1 && (end === 2.5 || end === 15 || end === 30 || end === 99.9) ? '+' : '');
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }
}
