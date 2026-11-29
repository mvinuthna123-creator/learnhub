import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'Home | LearnHub' },

  { path: 'courses', title: 'Courses | LearnHub',
    loadComponent: () => import('./pages/courses/courses').then(m => m.Courses) },

  { path: 'courses/:id', title: 'Course | LearnHub',
    loadComponent: () => import('./pages/course-detail/course-detail').then(m => m.CourseDetail) },

  { path: 'courses/:id/enroll', title: 'Enroll | LearnHub',
    loadComponent: () => import('./pages/enroll/enroll').then(m => m.Enroll) },

  { path: 'thank-you', title: 'Thank you | LearnHub',
    loadComponent: () => import('./pages/thank-you/thank-you').then(m => m.ThankYou) },

  { path: 'about', title: 'About | LearnHub',
    loadComponent: () => import('./pages/about/about').then(m => m.About) },

  { path: 'home', redirectTo: '', pathMatch: 'full' },

  { path: '**', title: 'Not found | LearnHub',
    loadComponent: () => import('./pages/not-found/not-found').then(m => m.NotFound) }
];
