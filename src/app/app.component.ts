import {
  Component,
  ElementRef,
  inject,
  OnInit,
  Renderer2,
  ViewChild,
} from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterOutlet,
} from '@angular/router';
import { NavBarComponent } from './nav-bar/nav-bar.component';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './services/authInterceptor';
import { AuthService } from './services/auth.service';
import { ModalService } from './modal.service';
import modal from 'bootstrap';
import $ from 'jquery';
import { AlertComponent } from './alert.component';
import { LoaderService } from './services/loader.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, HttpClientModule, AlertComponent],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true, // Ensures that multiple interceptors can be used
    },
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  @ViewChild('sessionTimeoutModal') modal?: ElementRef;

  title = 'fleet-management-web-app';
  showModal: boolean = false;
  showLoginErrorModal: boolean = false;
  public router = inject(Router);
  showSpecialComponent: boolean = true;
  showTopBar: boolean = true;
  isModalOpen = true;
  isLoading: Observable<boolean>;
  constructor(
    private authservice: AuthService,
    private renderer: Renderer2,
    private el: ElementRef,
    private modalService: ModalService,
    private loaderService: LoaderService
  ) {
    this.isLoading = this.loaderService.isLoading$;
  }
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

    this.modalService.modalState$.subscribe((state) => {
      console.log('triggered', state);
      if (state) {
        // @ts-ignore
        jQuery(this.modal?.nativeElement).modal('show');
      } else {
        // @ts-ignore
        jQuery(this.modal?.nativeElement).modal('hide');
        this.router.navigate(['/login']);
      }
    });
  }

  logOut() {
    this.authservice.logout();
    const element = document.getElementById('logoutModal');
    const element2 = document.getElementsByClassName('modal-backdrop')[0];
    console.log(element2);
    this.renderer.removeClass(element, 'show');
    if (element2) {
      element2.remove();
    }

    this.router.navigate(['/login']);
  }

  openModal() {
    this.modalService.openModal(); // Trigger modal open
  }

  closeModal() {
    this.modalService.closeModal(); // Trigger modal close
  }
}
