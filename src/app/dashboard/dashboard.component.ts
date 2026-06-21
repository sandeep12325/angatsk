import { CommonModule } from '@angular/common';
import { Comment } from '@angular/compiler';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  features = [
    { name: 'Login', route: '/login' },
    { name: 'Pagination', route: '/pagination' },
    { name: 'Sub-UnSub', route: '/sub' },
    { name: 'Signal', route: '/Signal' },
    { name: 'object', route: '/object' },
    { name: 'mailer', route: '/mailer' },
    { name: 'filter', route: '/filter' },
    { name: 'HTMl', route: '/html' },
    { name: 'model', route: '/model' },
    { name: 'student', route: '/student' },
    { name: 'project', route: '/project' },
    { name: 'reg', route: '/reg' },
    { name: 'hotel', route: '/hotel' },
    { name: 'Nested-Form', route: '/nested-form' },
  ];
}
