import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark"></div>
        <div>
          <div class="brand-title">Montreal Library</div>
          <div class="brand-sub">Angular + NgRx • .NET • SQL Server</div>
        </div>
      </div>

      <nav class="nav">
        <a routerLink="/authors" routerLinkActive="active">Authors</a>
        <a routerLink="/genres" routerLinkActive="active">Genres</a>
        <a routerLink="/books" routerLinkActive="active">Books</a>
      </nav>
    </aside>

    <main class="main">
      <router-outlet></router-outlet>
    </main>
  </div>
`

})
export class AppShellComponent {}
