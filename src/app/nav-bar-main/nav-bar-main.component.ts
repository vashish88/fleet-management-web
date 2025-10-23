import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { userService } from '../services/user.service';
import { notificationService } from '../services/notification.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Route, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { interval, Subscription, switchMap } from 'rxjs';
import { DynamicModalComponent } from '../components/dynamic-modal/dynamic-modal.component';

@Component({
  selector: 'app-nav-bar-main',
  imports: [CommonModule, RouterLink, FormsModule, DynamicModalComponent],
  templateUrl: './nav-bar-main.component.html',
  styleUrl: './nav-bar-main.component.css',
})
export class NavBarMainComponent {
  username: string = '';
  messages: any;
  initials: string = '';
  current_password: string = '';
  new_password: string = '';
  new_password_confirmation: string = '';
  user: any = {};
  total_notifications = 0;
  notificationSubscription!: Subscription;

  modalTitle: string = '';
  selectedNotification: any = null;

  currentPage = 1;
  lastPage = 1;
  isLoading = false;

  constructor(
    private userService: userService,
    private notificationService: notificationService,
    private router: Router
  ) {
    this.userService.getCurrentUser().subscribe((response) => {
      console.log(response);
      this.user = response;
      const firstName = response.first_name || '';
      const lastName = response.last_name || '';
      this.username = `${firstName} ${lastName}`;
      this.initials = (firstName.charAt(0) + lastName.charAt(0)).toUpperCase();

      this.fetchNotifications();
      this.notificationSubscription = interval(5000)
        .pipe(
          switchMap(() =>
            this.notificationService.getAllNotifications(this.currentPage)
          )
        )
        .subscribe((data) => this.processNotifications(data));
    });
  }

  changePassword() {
    if (this.new_password !== this.new_password_confirmation) {
      alert('New passwords do not match!');
      return;
    }

    // Call your service to update password here
    this.userService
      .changePassword({
        current_password: this.current_password,
        new_password: this.new_password,
        new_password_confirmation: this.new_password_confirmation,
      })
      .subscribe({
        next: (res) => {
          alert('Password updated successfully');
          this.current_password = '';
          this.new_password = '';
          this.new_password_confirmation = '';
        },
        error: (err) => {
          alert('Error updating password: ' + err.message);
        },
      });
  }

  private processNotifications(data: any) {
    const unread = data.data
      .filter((n: any) => !n.read_at)
      .map((n: any) => ({
        ...n,
        data: {
          ...n.data,
          notification_id: n.id,
        },
      }));

    this.messages = unread;
    this.total_notifications = unread.length;
    this.currentPage = data.current_page;
    this.lastPage = data.last_page;
    this.isLoading = false;
  }

  fetchNotifications(page: number = 1) {
    this.isLoading = true;
    this.notificationService
      .getAllNotifications(page)
      .subscribe((data: any) => {
        this.processNotifications(data);
      });
  }

  changePage(page: number, event: Event) {
    event.preventDefault();
    event.stopPropagation(); // prevent dropdown from closing

    if (page < 1 || page > this.lastPage || page === this.currentPage) return;

    this.fetchNotifications(page);
  }

  openNotification(data: any) {
    console.log(data);
    this.router.navigate(['/report-management'], {
      queryParams: { modal: data.type, id: data.id },
    });
    const notifId = data.notification_id;
    this.notificationService.markAsRead(notifId).subscribe();
    let title = '';
    switch (data.type) {
      case 'App\\Notifications\\CreatedNotification':
        title = 'Asset/Vehicle Created';
        break;
      case 'App\\Notifications\\ExpiryNotification':
        title = 'Expiry';
        break;
      case 'App\\Notifications\\InspectionCreatedNotification':
        title = 'Prestart Created';
        break;
      default:
        title = 'New Job Created';
    }
    this.modalTitle = title;
    this.selectedNotification = data;
  }

  ngOnDestroy() {
    if (this.notificationSubscription) {
      this.notificationSubscription.unsubscribe();
    }
  }
}
