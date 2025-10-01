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
import { siteService } from '../services/site.service';
import { AlertService } from '../alert.service';
import { ModalService } from '../modal.service';
import {
  ConfirmDialogComponent,
  ConfirmDialogData,
} from '../shared/confirm-dialog/confirm-dialog.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-sites',
  imports: [
    NavBarComponent,
    NavBarMainComponent,
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
  ],
  templateUrl: './sites.component.html',
  styleUrl: './sites.component.css',
})
export class SitesComponent implements OnInit {
  sites: any[] = [];
  siteForm = new FormGroup({
    name: new FormControl(''),
    location: new FormControl(''),
  });
  register: boolean = true;
  isLoading: boolean = false;
  selectedSiteId: number = 0;
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;
  sortBy: string = 'name';
  sortOrder: 'asc' | 'desc' = 'asc';
  constructor(
    private siteService: siteService,
    private alertService: AlertService,
    private modalService: ModalService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getAllSites();
  }

  getAllSites(page: number = 1, size: number = this.pageSize): void {
    this.isLoading = true;
    this.siteService
      .getAllSites(page, size, this.sortBy, this.sortOrder)
      .subscribe((res) => {
        this.sites = res.data;
        this.totalPages = res.last_page;
        this.currentPage = res.current_page;
        this.isLoading = false;
      });
  }

  toggleSort(column: string): void {
    if (this.sortBy === column) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = column;
      this.sortOrder = 'asc';
    }
    this.getAllSites(this.currentPage, this.pageSize);
  }

  registerSite() {
    const formData = new FormData();

    Object.keys(this.siteForm.controls).forEach((key) => {
      const value = this.siteForm.get(key)?.value;
      formData.append(key, value ? value.toString() : '');
    });

    this.siteService.createSite(formData).subscribe({
      next: (response) => {
        this.alertService.showAlert({
          type: 'success',
          message: 'Successfully registered!',
        });
        this.getAllSites();
        this.siteForm.reset();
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

  updateSite() {
    this.siteService
      .updateSite(this.siteForm.value, this.selectedSiteId)
      .subscribe({
        next: (response) => {
          this.alertService.showAlert({
            type: 'success',
            message: 'Successfully registered!',
          });
          this.getAllSites();
          this.siteForm.reset();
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
    event.preventDefault();
    this.register = false;
    this.siteForm.get('name')?.setValue(data.name);
    this.siteForm.get('location')?.setValue(data.location);
    this.selectedSiteId = data.id;
  }

  delete(data: any, event: MouseEvent) {
    event.preventDefault();
    const dialogData: ConfirmDialogData = {
      title: 'Delete Confirmation',
      message: `Are you sure you want to delete site "${data.name}"?`,
      confirmText: 'DELETE',
      cancelText: 'CANCEL',
    };
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: dialogData,
      panelClass: 'custom-dialog-container',
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.siteService.delete(data.id).subscribe({
          next: (response) => {
            this.alertService.showAlert({
              type: 'success',
              message: 'Successfully deleted!',
            });
            this.getAllSites(this.currentPage, this.pageSize);
            this.siteForm.reset();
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
