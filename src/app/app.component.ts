import { Component, inject, OnInit } from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterOutlet,
} from '@angular/router';
import { NavBarComponent } from './nav-bar/nav-bar.component';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'fleet-management-web-app';

  public router = inject(Router);
  showSpecialComponent: boolean = true;
  showTopBar: boolean = true;

  ngOnInit() {
    // Subscribe to router events and check if the URL matches your conditions
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd) // Filter only NavigationEnd events
      )
      .subscribe(() => {
        // Check if the current URL is one of the specific conditions
        const currentUrl = this.router.url;

        // Multiple conditions to check for the URL
        if (currentUrl === '/login' || currentUrl === '/') {
          this.showSpecialComponent = false;
        }

        if (currentUrl === '/login') {
          this.showTopBar = false;
        }
      });
  }
}
