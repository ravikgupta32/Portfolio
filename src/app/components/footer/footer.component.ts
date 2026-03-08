import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MagneticDirective } from '../../directives/magnetic.directive';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [MagneticDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
