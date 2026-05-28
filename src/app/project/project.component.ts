import { Component } from '@angular/core';
import { Project } from '../models/project.model';
import { PROJECT_DATA } from '../utils/project.data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project.component.html',
  styleUrl: './project.component.scss'
})
export class ProjectComponent {
  constructor() { }
  projectData: Project[] = PROJECT_DATA;
  ngOnInit()
  {
    console.log(this.projectData)
  }
}
