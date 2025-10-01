import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  private modalState = new BehaviorSubject<boolean>(false); // Initial state: modal is closed
  private modalLoginState = new BehaviorSubject<boolean>(false); // Initial state: modal is closed
  // Observable for components to subscribe to modal state changes
  modalState$ = this.modalState.asObservable();
  modalLoginState$ = this.modalState.asObservable();

  constructor() {}

  openModal() {
    console.log('service');
    this.modalState.next(true); // Open modal
  }

  closeModal() {
    this.modalState.next(false); // Close modal
  }

  openLoginModal() {
    console.log('service');
    this.modalLoginState.next(true); // Open modal
  }
}
