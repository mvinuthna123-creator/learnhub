import { Component, effect, inject, input, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { EnrollmentState } from '../../core/enrollment-state';
import { Course } from '../../core/models';

@Component({
  selector: 'app-enroll',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    @if (course(); as c) {
      <section class="card border-0 shadow-sm mx-auto" style="max-width: 520px">
        <div class="card-body p-4">
          <h1 class="h4">Enroll in {{ c.title }}</h1>
          <p class="text-muted">{{ c.hours }} hours · {{ c.price === 0 ? 'Free' : '$' + c.price }}</p>

          <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
            <div class="mb-3">
              <label for="name" class="form-label">Full name</label>
              <input id="name" class="form-control" formControlName="name" autocomplete="name"
                     [class.is-invalid]="f.name.invalid && f.name.touched">
              <div class="invalid-feedback">Please enter your name</div>
            </div>
            <div class="mb-3">
              <label for="email" class="form-label">Email</label>
              <input id="email" type="email" class="form-control" formControlName="email" autocomplete="email"
                     [class.is-invalid]="f.email.invalid && f.email.touched">
              <div class="invalid-feedback">Please enter a valid email</div>
            </div>

            @if (error()) { <div class="alert alert-danger py-2">{{ error() }}</div> }

            <div class="d-flex gap-2">
              <a class="btn btn-outline-secondary" [routerLink]="['/courses', c.id]">Cancel</a>
              <button class="btn btn-primary" type="submit" [disabled]="sending()">
                @if (sending()) { <span class="spinner-border spinner-border-sm me-2"></span> }
                Confirm enrolment
              </button>
            </div>
          </form>
        </div>
      </section>
    }
  `
})
export class Enroll {
  private api = inject(ApiService);
  private router = inject(Router);
  private state = inject(EnrollmentState);

  id = input.required<string>();          // filled from /courses/:id/enroll
  course = signal<Course | null>(null);
  error = signal('');
  sending = signal(false);

  form = inject(FormBuilder).nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]]
  });

  get f() { return this.form.controls; }

  constructor() {
    effect(() => {
      this.api.course(this.id()).subscribe({
        next: c => this.course.set(c),
        error: () => this.router.navigate(['/courses'])      // bad id: go back to the list
      });
    });
  }

  submit() {
    const course = this.course();
    if (this.form.invalid || !course) { this.form.markAllAsTouched(); return; }

    this.sending.set(true);
    this.error.set('');
    this.api.enroll({ courseId: course.id, ...this.form.getRawValue() }).subscribe({
      next: enrollment => {
        this.state.last.set({ ...enrollment, courseTitle: course.title });   // 1. leave a note
        this.router.navigate(['/thank-you']);                                // 2. change screen
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(e.status === 0 ? 'Cannot reach the server. Is the API running?'
                                      : e.error?.message || 'Could not enroll');
        this.sending.set(false);
      }
    });
  }
}
