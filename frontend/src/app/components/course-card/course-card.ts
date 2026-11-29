import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Course } from '../../core/models';

@Component({
  selector: 'app-course-card',
  imports: [RouterLink],
  template: `
    <article class="card h-100 shadow-sm border-0">
      <div class="card-body d-flex flex-column">
        <span class="badge text-bg-primary align-self-start text-capitalize mb-2">{{ course().category }}</span>
        <h2 class="h5">{{ course().title }}</h2>
        <p class="text-muted small flex-grow-1">{{ course().description }}</p>
        <p class="small mb-2"><i class="bi bi-clock me-1"></i>{{ course().hours }} hours · {{ course().level }}</p>
        <div class="d-flex justify-content-between align-items-center">
          <span class="fw-semibold">{{ course().price === 0 ? 'Free' : '$' + course().price }}</span>
          <div class="btn-group btn-group-sm">
            <button type="button" class="btn btn-outline-primary" (click)="view.emit(course().id)">Details</button>
            <a class="btn btn-primary" [routerLink]="['/courses', course().id, 'enroll']">Enroll</a>
          </div>
        </div>
      </div>
    </article>
  `
})
export class CourseCard {
  course = input.required<Course>();
  view = output<number>();
}


