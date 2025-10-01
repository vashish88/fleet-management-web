import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { login } from '../models/login.model';
import { catchError, of } from 'rxjs';
import { ModalService } from '../modal.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  standalone: true,
})
export class LoginComponent {
  @ViewChild('loginErrorModal') loginErrormodal?: ElementRef;
  modalHeader = '';
  modalMessage = '';
  constructor(private authservice: AuthService) {}

  public router = inject(Router);

  loginForm = new FormGroup({
    identifier: new FormControl(''),
    password: new FormControl(''),
  });

  login() {
    this.authservice.login(this.loginForm.value).subscribe({
      next: (response) => {
        // Handle the success response
        console.log('Success:', response);
        this.router.navigateByUrl('/dashboard');
      },
      error: (error) => {
        console.log(error);
        // Handle error in case catchError does not prevent it
        this.modalHeader = 'Incorrect Username or Password';
        this.modalMessage = error.error.error;
        if (error.status == 403) {
          this.modalHeader = 'Account Disabled';
        }
        // @ts-ignore
        jQuery(this.loginErrormodal?.nativeElement).modal('show');
        console.error('Final error handler:', error);
      },
      complete: () => {
        // Optional: you can also execute something when the request is complete
        console.log('Request complete');
      },
    });
    //this.router.navigateByUrl('/dashboard');
  }

  closeModal() {
    jQuery(this.loginErrormodal?.nativeElement).modal('hide');
  }
}
