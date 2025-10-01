import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

// Define the types of messages you want to display
export interface Alert {
  type: string; // e.g. 'success', 'error', 'info', 'warning'
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  private alertSubject = new Subject<Alert>();
  alert$ = this.alertSubject.asObservable();

  // Trigger an alert message
  showAlert(alert: Alert) {
    this.alertSubject.next(alert);
  }

  // Clear the alert message
  clearAlert() {
    this.alertSubject.next({ type: '', message: '' });
  }
}
