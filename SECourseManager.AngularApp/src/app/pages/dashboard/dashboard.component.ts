import { Router } from '@angular/router';
import { Component } from '@angular/core';
import { AuthService } from '@app-services/auth.service';

export class DashboardCard {
  title: string;
  text: string;
  type: string;
  bg: string;
  icon: string;
  constructor(title: string, text: string, type: string, bg: string, icon: string) {
    this.title = title;
    this.text = text;
    this.type = type;
    this.bg = bg;
    this.icon = icon;
  }
}

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  public publicCards: DashboardCard[] = [
    { title: 'STUDENT.CARDS.STUDENT_TITLE', text: 'STUDENT.CARDS.STUDENT_TEXT', type: '/students', bg: 'bg-primary text-white', icon: 'bi bi-person-badge' },
    { title: 'LECTURER.CARDS.LECTURER_TITLE', text: 'LECTURER.CARDS.LECTURER_TEXT', type: '/lecturers', bg: 'bg-success text-white', icon: 'bi bi-person-workspace' },
    { title: 'COURSES.CARDS.COURSE_TITLE', text: 'COURSES.CARDS.COURSE_TEXT', type: '/courses', bg: 'bg-warning text-white', icon: 'bi bi-book' },
  ];

  public authCards: DashboardCard[] = [
  ];

  constructor(
    private authService: AuthService,
    private router: Router) {

  }

  public get isLoginReqired(): boolean {
    return this.authService.isLoginRequired;
  }

  public get isLoggedIn(): boolean {
    return this.authService.isLoggedIn;
  }

  public logout() {
    this.authService.logout();
  }
}
