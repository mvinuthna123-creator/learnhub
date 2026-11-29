import { Component, OnDestroy, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { EnrollmentState } from '../../core/enrollment-state';

@Component({
  selector: 'app-thank-you',
  imports: [RouterLink],
  template: `
    @if (state.last(); as e) {
      <section class="card border-0 shadow-sm mx-auto text-center p-5" style="max-width: 520px">
        <i class="bi bi-check-circle-fill text-success display-3"></i>
        <h1 class="h3 mt-3">Thank you, {{ e.name }}!</h1>
        <p class="text-muted">
          You are enrolled in <strong>{{ e.courseTitle }}</strong>.
          A confirmation will be sent to {{ e.email }}.
        </p>
        <p class="small text-muted">Reference number: {{ e.id }}</p>
        <div class="d-flex justify-content-center gap-2">
          <a class="btn btn-primary" routerLink="/courses">Find more courses</a>
          <a class="btn btn-outline-secondary" routerLink="/">Home</a>
        </div>
      </section>
    }
  `
})
export class ThankYou implements OnDestroy {
  state = inject(EnrollmentState);
  private router = inject(Router);

  constructor() {
    if (!this.state.last()) {                      // opened directly, nothing to show
      this.router.navigate(['/courses'], { replaceUrl: true });
    }
  }

  ngOnDestroy() { this.state.last.set(null); }    // forget the note when leaving
}

