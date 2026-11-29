import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header>
      <nav class="navbar navbar-expand navbar-dark bg-dark">
        <div class="container">
          <a class="navbar-brand" routerLink="/"><i class="bi bi-mortarboard-fill me-2"></i>LearnHub</a>
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <a class="nav-link" routerLink="/" routerLinkActive="active"
                 [routerLinkActiveOptions]="{ exact: true }">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/courses" routerLinkActive="active">Courses</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/about" routerLinkActive="active">About</a>
            </li>
          </ul>
        </div>
      </nav>
    </header>

    <main class="container py-4"><router-outlet /></main>

    <footer class="text-center text-muted small py-3 border-top">LearnHub demo · Angular routing</footer>
  `
})
export class App {}


