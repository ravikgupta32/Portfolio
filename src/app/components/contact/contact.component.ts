import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { MagneticDirective } from '../../directives/magnetic.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, ScrollRevealDirective, MagneticDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  contactForm: FormGroup;
  
  isSubmitting = signal(false);
  isSubmitted = signal(false);
  hasError = signal(false);

  private http = inject(HttpClient);

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isSubmitting.set(true);
      this.hasError.set(false);
      
      const formspreeUrl = 'https://formspree.io/f/mnjgnlbj';
      
      this.http.post(formspreeUrl, this.contactForm.value).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.isSubmitted.set(true);
        },
        error: (err) => {
          console.error(err);
          this.isSubmitting.set(false);
          this.hasError.set(true);
        }
      });
    } else {
      this.contactForm.markAllAsTouched();
    }
  }

  resetForm() {
    this.contactForm.reset();
    this.isSubmitted.set(false);
    this.hasError.set(false);
  }
}
