import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-person',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact-person.component.html',
  styleUrl: './contact-person.component.scss'
})
export class ContactPersonComponent {
  @Input() shippingForm!: FormGroup;

  get contactForm(): FormGroup {
    return this.shippingForm.get('contactPerson') as FormGroup;
  }
}
