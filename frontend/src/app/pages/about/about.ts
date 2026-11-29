import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  template: `
    <section class="card border-0 shadow-sm">
      <div class="card-body p-4">
        <h1 class="h3">About LearnHub</h1>
        <p>This demo shows how Angular screens are connected with routing. The data comes from JSON files served by Express.</p>
        <p class="mb-0">This page is <strong>lazy loaded</strong>: its code downloaded only when you opened it.
          <a routerLink="/courses">See the courses</a>.</p>
      </div>
    </section>
  `
})
export class About {}

