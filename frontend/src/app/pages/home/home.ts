import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <section class="hero p-5 mb-4 text-white rounded-3">
      <h1 class="display-5 fw-bold">Learn something new</h1>
      <p class="lead">Pick a course and enrol in a minute.</p>
      <a class="btn btn-light btn-lg" routerLink="/courses">Browse all courses</a>
    </section>

    <h2 class="h4 mb-3">Start with a topic</h2>
    <div class="row g-3">
      @for (t of topics; track t.key) {
        <div class="col-md-4">
          <a class="card h-100 text-decoration-none shadow-sm" routerLink="/courses"
             [queryParams]="{ category: t.key }">
            <div class="card-body">
              <i [class]="'bi fs-1 text-primary ' + t.icon"></i>
              <h3 class="h5 mt-2 text-body">{{ t.label }}</h3>
              <p class="text-muted mb-0">{{ t.text }}</p>
            </div>
          </a>
        </div>
      }
    </div>
  `,
  styles: `.hero { background: linear-gradient(135deg, #0d6efd, #6f42c1); }`
})
export class Home {
  topics = [
    { key: 'web',    label: 'Web Development', icon: 'bi-globe',          text: 'HTML, CSS, Angular and Express' },
    { key: 'data',   label: 'Data',            icon: 'bi-bar-chart-fill', text: 'Understand and chart your data' },
    { key: 'design', label: 'Design',          icon: 'bi-palette-fill',   text: 'Make interfaces people enjoy' }
  ];
}
