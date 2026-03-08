import { Directive, ElementRef, OnInit, OnDestroy, inject, input } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  private el = inject(ElementRef);
  private observer: IntersectionObserver | null = null;
  
  // Custom threshold, defaults to 0.1 (10% visible)
  threshold = input<number>(0.1);
  // Custom delay in ms
  delay = input<number>(0);

  ngOnInit() {
    // Initial styles
    this.el.nativeElement.style.opacity = '0';
    this.el.nativeElement.style.transform = 'translateY(30px)';
    this.el.nativeElement.style.transition = `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${this.delay()}ms, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${this.delay()}ms`;
    this.el.nativeElement.style.willChange = 'opacity, transform';

    // Reduced motion check
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      this.el.nativeElement.style.opacity = '1';
      this.el.nativeElement.style.transform = 'none';
      return;
    }

    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        this.el.nativeElement.style.opacity = '1';
        this.el.nativeElement.style.transform = 'translateY(0)';
        this.observer?.unobserve(this.el.nativeElement);
      }
    }, {
      threshold: this.threshold()
    });

    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
