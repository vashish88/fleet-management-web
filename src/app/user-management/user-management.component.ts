import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { userService } from '../services/user.service';
import { ModalService } from '../modal.service';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AlertService } from '../alert.service';
import { permissionService } from '../services/permissions.service';
import { roleService } from '../services/roles.service';
import { siteService } from '../services/site.service';
import {
  ConfirmDialogComponent,
  ConfirmDialogData,
} from '../shared/confirm-dialog/confirm-dialog.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-user-management',
  imports: [
    NavBarComponent,
    NavBarMainComponent,
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
  ],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.css',
})
export class UserManagementComponent implements OnInit {
  users: any[] = [];
  selectedUserId: number = 0;
  isLoading: boolean = false;
  register: boolean = true;
  roles: any[] = [];
  sites: any[] = [];
  searchText: string = '';
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;

  profileForm = new FormGroup({
    first_name: new FormControl(''),
    last_name: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl(''),
    username: new FormControl(''),
    unit: new FormControl('None'),
    phone_number: new FormControl(''),
    hr_number: new FormControl(''),
    status: new FormControl(''),
    role: new FormControl(''),
  });

  constructor(
    @Inject(PLATFORM_ID) private platformId: any,
    private userService: userService,
    private alertService: AlertService,
    private roleService: roleService,
    private modalService: ModalService,
    private siteService: siteService,
    private dialog: MatDialog
  ) {}
  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.getAllUsers();
        this.getAllRoles();
        this.getAllSites();
      }, 0);
    }
  }

  registerUser() {
    this.userService.createUser(this.profileForm.value).subscribe({
      next: (response) => {
        this.alertService.showAlert({
          type: 'success',
          message: 'Successfully registered!',
        });
        this.getAllUsers(this.currentPage, this.pageSize);
        this.profileForm.reset();
      },
      error: (error) => {
        this.alertService.showAlert({
          type: 'error',
          message: error.error.message,
        });
        //this.modalService.openModal();
      },
    });
  }

  delete(data: any, event: MouseEvent) {
    event.preventDefault();
    const dialogData: ConfirmDialogData = {
      title: 'Delete Confirmation',
      message: `Are you sure you want to delete user "${data.username}"?`,
      confirmText: 'DELETE',
      cancelText: 'CANCEL',
    };
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: dialogData,
      panelClass: 'custom-dialog-container',
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.userService.delete(data.id).subscribe({
          next: (response) => {
            this.alertService.showAlert({
              type: 'success',
              message: 'Successfully deleted!',
            });
            this.getAllUsers(this.currentPage, this.pageSize);
            this.profileForm.reset();
            this.register = true;
          },
          error: (error) => {
            this.alertService.showAlert({
              type: 'error',
              message: error.error.message,
            });
          },
        });
      }
    });
  }

  getAllUsers(
    page: number = 1,
    size: number = this.pageSize,
    search: string = ''
  ) {
    this.isLoading = true;
    this.pageSize = size;

    this.userService.getAllUsers(page, size, search).subscribe(
      (res: any) => {
        this.users = res.data;
        this.totalPages = res.last_page || 1;
        this.isLoading = false;
        this.currentPage = res.current_page;
      },
      (err) => {
        console.error('Error fetching users:', err);
        this.isLoading = false;
      }
    );
  }

  getAllRoles() {
    this.isLoading = true;
    this.roleService.getAllRoles(1, 100).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.roles = response.data;
      },
      error: (error) => {
        this.isLoading = false;
        this.isLoading = false;
        // this.modalService.openModal();
      },
    });
  }

  getAllSites() {
    this.isLoading = true;
    this.siteService.getAllSites(1, 100).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.sites = response.data;
      },
      error: (error) => {
        this.isLoading = false;
        // this.modalService.openModal();
      },
    });
  }

  edit(data: any, event: MouseEvent) {
    event.preventDefault();
    this.register = false;
    this.profileForm.get('first_name')?.setValue(data.first_name);
    this.profileForm.get('last_name')?.setValue(data.last_name);
    this.profileForm.get('email')?.setValue(data.email);
    this.profileForm.get('password')?.setValue(data.password);
    this.profileForm
      .get('unit')
      ?.setValue(data.unit == null ? 'None' : data.unit);
    this.profileForm.get('username')?.setValue(data.username);
    this.profileForm.get('phone_number')?.setValue(data.phone_number);
    this.profileForm.get('hr_number')?.setValue(data.hr_number);
    this.profileForm.get('role')?.setValue(data.roles[0]?.name);
    this.profileForm.get('status')?.setValue(data.status);
    this.selectedUserId = data.id;
  }

  updateUser() {
    this.userService
      .updateUser(this.profileForm.value, this.selectedUserId)
      .subscribe({
        next: (response) => {
          console.log('Success:', response);
          this.getAllUsers(this.currentPage, this.pageSize);
          this.profileForm.reset();
          this.register = true;
        },
        error: (error) => {
          console.log('Error:');
          this.alertService.showAlert({
            type: 'error',
            message: error.error.message,
          });
        },
      });
  }
}
