import { Directive, ElementRef, HostListener, input } from '@angular/core';

@Directive({
  selector: '[appMagnetic]',
  standalone: true
})
export class MagneticDirective {
  // Magnet strength (pull multiplier)
  strength = input<number>(40);

  constructor(private el: ElementRef) {}

  @HostListener('mousemove', ['$event'])
  onMouseMove(e: MouseEvent) {
    const element = this.el.nativeElement;
    const { left, top, width, height } = element.getBoundingClientRect();
    
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;

    const pullX = (x / width) * this.strength();
    const pullY = (y / height) * this.strength();

    // Reduce duration during hover for immediate tracking
    element.style.transition = 'transform 0.1s linear';
    element.style.transform = `translate(${pullX}px, ${pullY}px)`;
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    const element = this.el.nativeElement;
    // Reset transform smoothly
    element.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
    element.style.transform = 'translate(0px, 0px)';
  }
}
