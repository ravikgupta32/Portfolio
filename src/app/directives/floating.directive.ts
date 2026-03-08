import { Directive, ElementRef, OnInit, input } from '@angular/core';

@Directive({
  selector: '[appFloating]',
  standalone: true
})
export class FloatingDirective implements OnInit {
  // Configurable inputs
  duration = input<number>(3); // seconds
  delay = input<number>(0);
  distance = input<string>('15px'); // distance of bobbing

  constructor(private el: ElementRef) {}

  ngOnInit() {
    // Inject keyframes dynamically if not present
    if (!document.getElementById('floating-keyframes')) {
      const style = document.createElement('style');
      style.id = 'floating-keyframes';
      style.innerHTML = `
        @keyframes customFloat {
          0% { transform: translateY(0); }
          50% { transform: translateY(var(--float-distance, -15px)); }
          100% { transform: translateY(0); }
        }
      `;
      document.head.appendChild(style);
    }

    const { style } = this.el.nativeElement;
    
    // Set custom property for distance
    style.setProperty('--float-distance', `-${this.distance()}`);
    
    // Apply animation
    style.animation = `customFloat ${this.duration()}s ease-in-out ${this.delay()}s infinite`;
  }
}
