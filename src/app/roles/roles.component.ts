import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { roleService } from '../services/roles.service';
import { AlertService } from '../alert.service';
import { ModalService } from '../modal.service';
import {
  NgLabelTemplateDirective,
  NgOptionTemplateDirective,
  NgSelectComponent,
} from '@ng-select/ng-select';
import { permissionService } from '../services/permissions.service';
import {
  ConfirmDialogComponent,
  ConfirmDialogData,
} from '../shared/confirm-dialog/confirm-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { siteService } from '../services/site.service';

export interface DropdownItem {
  item_id: number;
  item_text: string;
}

@Component({
  standalone: true,
  selector: 'app-roles',
  imports: [
    NavBarComponent,
    NavBarMainComponent,
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
    NgLabelTemplateDirective,
    NgOptionTemplateDirective,
    NgSelectComponent,
  ],
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.css',
})
export class RolesComponent {
  selectedPermission: any[] = [];
  selectedContract: number[] = [];

  roles: any[] = [];
  permissions: any[] = [];
  contracts: any[] = [];
  register: boolean = true;
  isLoading: boolean = false;
  selectedRoleId: number = 0;
  name: any;

  currentPage = 1;
  pageSize = 10;
  totalPages = 1;

  constructor(
    private roleService: roleService,
    private permissionService: permissionService,
    private siteService: siteService,
    private alertService: AlertService,
    private modalService: ModalService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getAllRoles();
    this.getAllPermissions();
    this.getAllContracts();
  }

  getAllRoles(page = 1, size = this.pageSize) {
    this.isLoading = true;
    this.roleService.getAllRoles(page, size).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.roles = response.data;
        this.totalPages = response.last_page;
        this.currentPage = response.current_page;
      },
      error: (error) => {
        this.isLoading = false;
        // this.modalService.openModal();
      },
    });
  }

  getAllPermissions() {
    this.isLoading = true;
    this.permissionService.getAllPermissions().subscribe({
      next: (response) => {
        this.isLoading = false;
        this.permissions = response.data;
      },
      error: (error) => {
        this.isLoading = false;
        // this.modalService.openModal();
      },
    });
  }

  getAllContracts() {
    this.isLoading = true;
    this.siteService.getAllSites(1, 100).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.contracts = response.data;
      },
      error: (error) => {
        this.isLoading = false;
        // this.modalService.openModal();
      },
    });
  }

  registerRole() {
    const data = {
      name: this.name,
      permissions: this.selectedPermission,
      contracts: this.selectedContract,
    };

    this.roleService.createRole(data).subscribe((response) => {
      this.getAllRoles();
      this.name = '';
      this.selectedPermission = [];
      this.selectedContract = [];
    });
  }

  updateRole() {
    const data = {
      name: this.name,
      permissions: this.selectedPermission,
      contracts: this.selectedContract,
    };
    this.roleService.updateRole(data, this.selectedRoleId).subscribe({
      next: (response) => {
        this.alertService.showAlert({
          type: 'success',
          message: 'Successfully registered!',
        });
        this.getAllRoles();
        this.name = '';
        this.selectedPermission = [];
        this.selectedContract = [];
      },
      error: (error) => {
        this.alertService.showAlert({
          type: 'error',
          message: error.error.message,
        });
        this.modalService.openModal();
      },
    });
  }

  edit(data: any, event: MouseEvent) {
    console.log(data);
    event.preventDefault();
    this.register = false;
    this.name = data.name;
    this.selectedPermission = data.permissions.map((p: any) => p.name);
    this.selectedContract = data.contracts.map((p: any) => p.id);
    console.log(this.selectedContract);
    //this.RoleForm.get('name')?.setValue(data.name);
    this.selectedRoleId = data.id;
  }

  delete(data: any, event: MouseEvent) {
    event.preventDefault();
    const dialogData: ConfirmDialogData = {
      title: 'Delete Confirmation',
      message: `Are you sure you want to delete role "${data.name}"?`,
      confirmText: 'DELETE',
      cancelText: 'CANCEL',
    };
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: dialogData,
      panelClass: 'custom-dialog-container',
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.roleService.delete(data.id).subscribe({
          next: (response) => {
            this.alertService.showAlert({
              type: 'success',
              message: 'Successfully deleted!',
            });
            this.getAllRoles(this.currentPage, this.pageSize);
            this.name = '';
            this.selectedPermission = [];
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
}
