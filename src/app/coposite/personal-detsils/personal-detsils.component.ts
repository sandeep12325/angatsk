import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-personal-detsils',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './personal-detsils.component.html',
  styleUrl: './personal-detsils.component.scss'
})
export class PersonalDetsilsComponent {
  @Input() mainForm!: FormGroup;

  get personalForm()
  {
    
    return this.mainForm.get('personal') as FormGroup
  }

}
