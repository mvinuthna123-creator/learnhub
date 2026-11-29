import { Location } from '@angular/common';
import { Component, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { Course } from '../../core/models';

@Component({
  selector: 'app-course-detail',
  imports: [RouterLink],
  template: `
    @if (notFound()) {
      <div class="alert alert-warning">
        Course number {{ id() }} does not exist.
        <a routerLink="/courses" class="alert-link">Back to all courses</a>
      </div>
    } @else if (course(); as c) {
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb">
          <li class="breadcrumb-item"><a routerLink="/">Home</a></li>
          <li class="breadcrumb-item"><a routerLink="/courses">Courses</a></li>
          <li class="breadcrumb-item active" aria-current="page">{{ c.title }}</li>
        </ol>
      </nav>

      <article class="card border-0 shadow-sm">
        <div class="card-body p-4">
          <span class="badge text-bg-primary text-capitalize">{{ c.category }}</span>
          <h1 class="h3 mt-2">{{ c.title }}</h1>
          <p class="lead">{{ c.description }}</p>

          <dl class="row">
            <dt class="col-sm-3">Instructor</dt><dd class="col-sm-9">{{ c.instructor }}</dd>
            <dt class="col-sm-3">Level</dt><dd class="col-sm-9">{{ c.level }}</dd>
            <dt class="col-sm-3">Duration</dt><dd class="col-sm-9">{{ c.hours }} hours</dd>
            <dt class="col-sm-3">Price</dt><dd class="col-sm-9">{{ c.price === 0 ? 'Free' : '$' + c.price }}</dd>
          </dl>

          <div class="d-flex gap-2">
            <button type="button" class="btn btn-outline-secondary" (click)="back()">
              <i class="bi bi-arrow-left"></i> Back
            </button>
            <a class="btn btn-primary" [routerLink]="['/courses', c.id, 'enroll']">Enroll now</a>
            <a class="btn btn-link ms-auto" [routerLink]="['/courses', c.id + 1]">Next course →</a>
          </div>
        </div>
      </article>
    }
  `
})
export class CourseDetail {
  private api = inject(ApiService);
  private location = inject(Location);

  id = input.required<string>();          // filled from /courses/:id
  course = signal<Course | null>(null);
  notFound = signal(false);

  constructor() {
    effect(() => {                          // runs again every time id() changes
      this.api.course(this.id()).subscribe({
        next: c => { this.course.set(c); this.notFound.set(false); },
        error: () => this.notFound.set(true)
      });
    });
  }

  back() { this.location.back(); }
}
