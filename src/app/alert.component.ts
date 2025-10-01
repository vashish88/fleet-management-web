import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { Alert, AlertService } from './alert.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.css'],
  imports: [CommonModule],
  standalone: true,
})
export class AlertComponent implements OnInit, OnDestroy {
  alert: Alert | null = null;
  private alertSubscription: Subscription = new Subscription();

  constructor(private alertService: AlertService) {}

  ngOnInit() {
    // Subscribe to the alert messages
    this.alertSubscription = this.alertService.alert$.subscribe(
      (alert: Alert) => {
        this.alert = alert;
        // Optional: Automatically clear the alert after 5 seconds
        if (alert && alert.message) {
          setTimeout(() => {
            this.alert = null;
          }, 5000); // Clear after 5 seconds
        }
      }
    );
  }

  ngOnDestroy() {
    // Unsubscribe when the component is destroyed to avoid memory leaks
    if (this.alertSubscription) {
      this.alertSubscription.unsubscribe();
    }
  }

  clearAlert() {
    // Manually clear the alert
    this.alertService.clearAlert();
  }
}
