import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="card border-0 shadow-sm mx-auto text-center p-5" style="max-width: 480px">
      <i class="bi bi-compass text-secondary display-3"></i>
      <h1 class="h3 mt-3">404 - Page not found</h1>
      <p class="text-muted">There is nothing at <code>{{ router.url }}</code>.</p>
      <a class="btn btn-primary" routerLink="/">Go home</a>
    </section>
  `
})
export class NotFound {
  router = inject(Router);
}

