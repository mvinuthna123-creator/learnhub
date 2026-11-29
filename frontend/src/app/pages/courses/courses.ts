import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { Course } from '../../core/models';
import { CourseCard } from '../../components/course-card/course-card';

@Component({
  selector: 'app-courses',
  imports: [RouterLink, CourseCard],
  template: `
    <h1 class="h3">Courses</h1>

    <form class="row g-2 mb-3" (submit)="search(box.value); $event.preventDefault()">
      <div class="col-sm-6 col-md-4">
        <input #box type="search" class="form-control" placeholder="Search courses..."
               aria-label="Search courses" [value]="q() ?? ''">
      </div>
      <div class="col-auto"><button class="btn btn-primary" type="submit"><i class="bi bi-search"></i></button></div>
    </form>

    <div class="d-flex flex-wrap gap-2 mb-4">
      <a class="btn btn-sm text-capitalize" routerLink="/courses"
         [queryParams]="{ category: null }" queryParamsHandling="merge"
         [class.btn-primary]="!category()" [class.btn-outline-primary]="!!category()">All</a>
      @for (c of categories(); track c) {
        <a class="btn btn-sm text-capitalize" routerLink="/courses"
           [queryParams]="{ category: c }" queryParamsHandling="merge"
           [class.btn-primary]="category() === c" [class.btn-outline-primary]="category() !== c">{{ c }}</a>
      }
    </div>

    <div class="row g-3">
      @for (c of filtered(); track c.id) {
        <div class="col-12 col-md-6 col-lg-4">
          <app-course-card [course]="c" (view)="open($event)" />
        </div>
      } @empty {
        <p class="text-muted">No courses match. <a routerLink="/courses">Clear filters</a></p>
      }
    </div>
  `
})
export class Courses {
  private api = inject(ApiService);
  private router = inject(Router);

  // these two are filled automatically from the URL: /courses?category=web&q=angular
  category = input<string>();
  q = input<string>();

  courses = signal<Course[]>([]);

  categories = computed(() => [...new Set(this.courses().map(c => c.category))]);

  filtered = computed(() => {
    const cat = this.category();
    const term = (this.q() ?? '').toLowerCase();
    return this.courses().filter(c =>
      (!cat || c.category === cat) &&
      (!term || (c.title + ' ' + c.description).toLowerCase().includes(term)));
  });

  constructor() {
    this.api.courses().subscribe(list => this.courses.set(list));
  }

  search(term: string) {
    this.router.navigate(['/courses'], {
      queryParams: { q: term.trim() || null },
      queryParamsHandling: 'merge'
    });
  }

  open(id: number) {
    this.router.navigate(['/courses', id]);
  }
}
