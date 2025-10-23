import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { vehicleService } from '../services/vehicle.service';
import { ModalService } from '../modal.service';
import { Vehicle } from '../models/vehicle.model';
import { CommonModule, DatePipe, isPlatformBrowser } from '@angular/common';
import { AlertService } from '../alert.service';
import { MatDialog } from '@angular/material/dialog';
import {
  ConfirmDialogComponent,
  ConfirmDialogData,
} from '../shared/confirm-dialog/confirm-dialog.component';
import { siteService } from '../services/site.service';

@Component({
  selector: 'app-vehicle-registration',
  imports: [
    NavBarComponent,
    NavBarMainComponent,
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
  ],
  providers: [DatePipe],
  templateUrl: './vehicle-registration.component.html',
  styleUrls: ['./vehicle-registration.component.css'],
})
export class VehicleRegistrationComponent implements OnInit {
  isLoading: boolean = false;
  vehicles: any[] = [];
  register: boolean = true;
  selectedVehicleId: any;
  contracts: any;
  searchTerm: string = '';

  currentPage = 1;
  pageSize = 10;
  totalPages = 1;
  // Typing the pdf_upload FormControl as File | null
  vehicleForm = new FormGroup({
    number: new FormControl(''),
    plate_number: new FormControl(''),
    make: new FormControl(''),
    model: new FormControl(''),
    year: new FormControl(''),
    category: new FormControl('car'),
    type: new FormControl(''),
    toll_rating: new FormControl(1),
    power_source: new FormControl(''),
    status: new FormControl(''),
    contract_id: new FormControl(''),
    site_location: new FormControl(''),
    insurance_expiry_date: new FormControl(''),
    istimara_expiry_date: new FormControl(''),
    operating_card_expiry_date: new FormControl(''),
    mpvi_expiry_date: new FormControl(''),
    mileage: new FormControl(''),
    last_service_date: new FormControl(''),
    next_service_due: new FormControl(''),
    pdf_upload_istimara: new FormControl<File | null>(null),
    pdf_upload_insurance: new FormControl<File | null>(null),
    pdf_upload_operating_cards: new FormControl<File | null>(null),
    pdf_upload_mpvi: new FormControl<File | null>(null),
  });

  constructor(
    @Inject(PLATFORM_ID) private platformId: any,
    private vehicleService: vehicleService,
    private alertService: AlertService,
    private siteService: siteService,
    private modalService: ModalService,
    private datePipe: DatePipe,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.getVehicles();
        this.getAllSites();
      }, 0);
    }
  }

  // Function to format the date using DatePipe
  formatDate(date: any): string {
    console.log('date', date);
    return this.datePipe.transform(date, 'dd MMMM yyyy HH:mm')!;
  }

  onFileChange1(event: any): void {
    const file = event.target.files[0]; // Get the first selected file
    if (file) {
      this.vehicleForm.patchValue({
        pdf_upload_istimara: file, // Update form control with the selected file
      });
    }
  }

  onFileChange2(event: any): void {
    const file = event.target.files[0]; // Get the first selected file
    if (file) {
      this.vehicleForm.patchValue({
        pdf_upload_insurance: file, // Update form control with the selected file
      });
    }
  }

  onFileChange3(event: any): void {
    const file = event.target.files[0]; // Get the first selected file
    if (file) {
      this.vehicleForm.patchValue({
        pdf_upload_operating_cards: file, // Update form control with the selected file
      });
    }
  }

  onFileChange4(event: any): void {
    const file = event.target.files[0]; // Get the first selected file
    if (file) {
      this.vehicleForm.patchValue({
        pdf_upload_mpvi: file, // Update form control with the selected file
      });
    }
  }

  // Function to register the vehicle
  registerVehicle(): void {
    console.log('cat', this.vehicleForm.get('category'));
    const formData = new FormData();

    formData.append('model', 'any');
    formData.append('site_location', 'any');
    formData.append('year', '2025');

    formData.append('number', this.vehicleForm.get('number')?.value || '');
    formData.append(
      'plate_number',
      this.vehicleForm.get('plate_number')?.value || ''
    );
    formData.append('make', this.vehicleForm.get('make')?.value || '');
    formData.append('category', this.vehicleForm.get('type')?.value || '');
    formData.append('type', this.vehicleForm.get('type')?.value || '');
    formData.append(
      'power_source',
      this.vehicleForm.get('power_source')?.value || ''
    );
    formData.append('toll_rating', '1');
    formData.append('status', this.vehicleForm.get('status')?.value || '');
    formData.append(
      'contract_id',
      this.vehicleForm.get('contract_id')?.value || ''
    );
    formData.append(
      'insurance_expiry_date',
      this.vehicleForm.get('insurance_expiry_date')?.value || ''
    );
    formData.append(
      'istimara_expiry_date',
      this.vehicleForm.get('istimara_expiry_date')?.value || ''
    );
    formData.append(
      'operating_card_expiry_date',
      this.vehicleForm.get('operating_card_expiry_date')?.value || ''
    );
    formData.append(
      'mpvi_expiry_date',
      this.vehicleForm.get('mpvi_expiry_date')?.value || ''
    );
    formData.append('mileage', this.vehicleForm.get('mileage')?.value || '');
    formData.append(
      'last_service_date',
      this.vehicleForm.get('last_service_date')?.value || ''
    );
    formData.append(
      'next_service_due',
      this.vehicleForm.get('next_service_due')?.value || ''
    );

    const file1 = this.vehicleForm.get('pdf_upload_istimara')?.value;
    const file2 = this.vehicleForm.get('pdf_upload_insurance')?.value;
    const file3 = this.vehicleForm.get('pdf_upload_operating_cards')?.value;
    const file4 = this.vehicleForm.get('pdf_upload_mpvi')?.value;

    if (file1 instanceof File) {
      formData.append('pdf_upload_istimara', file1, file1.name);
    }
    if (file2 instanceof File) {
      formData.append('pdf_upload_insurance', file2, file2.name);
    }
    if (file3 instanceof File) {
      formData.append('pdf_upload_operating_cards', file3, file3.name);
    }
    if (file4 instanceof File) {
      formData.append('pdf_upload_mpvi', file4, file4.name);
    }

    this.vehicleService.createVehicle(formData).subscribe({
      next: (response) => {
        this.alertService.showAlert({
          type: 'success',
          message: 'Successfully registered!',
        });
        this.getVehicles(this.currentPage, this.pageSize);
        this.vehicleForm.reset();
      },
      error: (error) => {
        this.alertService.showAlert({
          type: 'error',
          message: error.error.message,
        });
      },
    });
  }

  edit(data: any, event: MouseEvent) {
    this.register = false;
    event.preventDefault();
    this.vehicleForm.get('number')?.setValue(data.number);
    this.vehicleForm.get('plate_number')?.setValue(data.plate_number);
    this.vehicleForm.get('make')?.setValue(data.make);
    this.vehicleForm.get('type')?.setValue(data.type);
    this.vehicleForm.get('status')?.setValue(data.status);
    this.vehicleForm.get('power_source')?.setValue(data.power_source);
    this.vehicleForm.get('contract_id')?.setValue(data.contract_id);

    this.vehicleForm
      .get('insurance_expiry_date')
      ?.setValue(data.insurance_expiry_date);
    this.vehicleForm
      .get('istimara_expiry_date')
      ?.setValue(data.istimara_expiry_date);
    this.vehicleForm
      .get('operating_card_expiry_date')
      ?.setValue(data.operating_card_expiry_date);
    this.vehicleForm.get('mpvi_expiry_date')?.setValue(data.mpvi_expiry_date);
    this.selectedVehicleId = data.id;
  }

  delete(data: any, event: MouseEvent) {
    event.preventDefault();
    const dialogData: ConfirmDialogData = {
      title: 'Delete Confirmation',
      message: `Are you sure you want to delete vehicle "${data.plate_number}"?`,
      confirmText: 'DELETE',
      cancelText: 'CANCEL',
    };
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: dialogData,
      panelClass: 'custom-dialog-container',
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.vehicleService.delete(data.id).subscribe({
          next: (response) => {
            this.alertService.showAlert({
              type: 'success',
              message: 'Successfully deleted!',
            });
            this.getVehicles(this.currentPage, this.pageSize);
            this.vehicleForm.reset();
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

  updateVehicle() {
    const formData = new FormData();
    formData.append('model', 'any');
    formData.append('site_location', 'any');
    formData.append('year', '2025');
    formData.append('number', this.vehicleForm.get('number')?.value || '');
    formData.append(
      'plate_number',
      this.vehicleForm.get('plate_number')?.value || ''
    );
    formData.append('make', this.vehicleForm.get('make')?.value || '');

    formData.append('category', 'car');
    formData.append('type', this.vehicleForm.get('type')?.value || '');
    formData.append(
      'power_source',
      this.vehicleForm.get('power_source')?.value || ''
    );
    formData.append('toll_rating', '1');
    formData.append('status', this.vehicleForm.get('status')?.value || '');
    formData.append(
      'contract_id',
      this.vehicleForm.get('contract_id')?.value || ''
    );
    formData.append(
      'istimara_expiry_date',
      this.vehicleForm.get('istimara_expiry_date')?.value || ''
    );
    formData.append(
      'operating_card_expiry_date',
      this.vehicleForm.get('operating_card_expiry_date')?.value || ''
    );
    formData.append(
      'insurance_expiry_date',
      this.vehicleForm.get('insurance_expiry_date')?.value || ''
    );
    formData.append(
      'mpvi_expiry_date',
      this.vehicleForm.get('mpvi_expiry_date')?.value || ''
    );

    const file1 = this.vehicleForm.get('pdf_upload_istimara')?.value;
    const file2 = this.vehicleForm.get('pdf_upload_insurance')?.value;
    const file3 = this.vehicleForm.get('pdf_upload_operating_cards')?.value;
    const file4 = this.vehicleForm.get('pdf_upload_mpvi')?.value;

    if (file1 instanceof File) {
      formData.append('pdf_upload_istimara', file1, file1.name);
    }
    if (file2 instanceof File) {
      formData.append('pdf_upload_insurance', file2, file2.name);
    }
    if (file3 instanceof File) {
      formData.append('pdf_upload_operating_cards', file3, file3.name);
    }
    if (file4 instanceof File) {
      formData.append('pdf_upload_mpvi', file4, file4.name);
    }

    this.vehicleService
      .updateVehicle(formData, this.selectedVehicleId)
      .subscribe({
        next: (response) => {
          this.alertService.showAlert({
            type: 'success',
            message: 'Successfully registered!',
          });
          this.getVehicles(this.currentPage, this.pageSize);
          this.vehicleForm.reset();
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

  onSearchClick() {
    this.getVehicles(1, this.pageSize, this.searchTerm);
  }
  // Function to get all vehicles
  getVehicles(
    page = 1,
    size = this.pageSize,
    searchTerm: string = this.searchTerm
  ): void {
    this.isLoading = true;
    this.vehicleService.getAllVehicles(page, size, searchTerm).subscribe({
      next: (response) => {
        console.log('Success:', response);
        this.vehicles = response.data;
        this.isLoading = false;
        this.totalPages = response.last_page;
        this.currentPage = response.current_page;
      },
      error: (error) => {
        this.isLoading = false;
        // this.alertService.showAlert({
        //   type: 'error',
        //   message: error.error.message,
        // });
      },
    });
  }

  getAllSites(page = 1, size = this.pageSize) {
    this.isLoading = true;
    this.siteService.getAllSites(page, size).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.contracts = response.data;
      },
      error: (error) => {
        this.isLoading = false;
      },
    });
  }

  viewPdfistimara(data: any, event: MouseEvent) {
    event.preventDefault();

    this.vehicleService.downloadPdfistimara(data.id).subscribe((data: Blob) => {
      console.log(data);
      const mimeType = data.type || 'application/octet-stream';
      const extension = this.getExtensionFromMimeType(mimeType);
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const fileName = `istimara_${timestamp}.${extension}`;
      const fileURL = URL.createObjectURL(data); // Create a URL for the Blob
      const link = document.createElement('a');
      link.href = fileURL; // Set the URL to the Blob
      link.download = fileName; // Set a default file name for the download
      link.click(); // Trigger the download
    });
  }

  viewPdfinsurance(data: any, event: MouseEvent) {
    event.preventDefault();

    this.vehicleService
      .downloadPdfinsurance(data.id)
      .subscribe((data: Blob) => {
        console.log(data);
        const mimeType = data.type || 'application/octet-stream';
        const extension = this.getExtensionFromMimeType(mimeType);
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const fileName = `insurance${timestamp}.${extension}`;
        const fileURL = URL.createObjectURL(data); // Create a URL for the Blob
        const link = document.createElement('a');
        link.href = fileURL; // Set the URL to the Blob
        link.download = fileName; // Set a default file name for the download
        link.click(); // Trigger the download
      });
  }

  viewPdfcard(data: any, event: MouseEvent) {
    event.preventDefault();

    this.vehicleService.downloadPdfcard(data.id).subscribe((data: Blob) => {
      console.log(data);
      const mimeType = data.type || 'application/octet-stream';
      const extension = this.getExtensionFromMimeType(mimeType);
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const fileName = `operating_card_${timestamp}.${extension}`;
      const fileURL = URL.createObjectURL(data); // Create a URL for the Blob
      const link = document.createElement('a');
      link.href = fileURL; // Set the URL to the Blob
      link.download = fileName; // Set a default file name for the download
      link.click(); // Trigger the download
    });
  }

  viewPdfmpvi(data: any, event: MouseEvent) {
    event.preventDefault();

    this.vehicleService.downloadPdfmpvi(data.id).subscribe((data: Blob) => {
      console.log(data);
      const mimeType = data.type || 'application/octet-stream';
      const extension = this.getExtensionFromMimeType(mimeType);
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const fileName = `mpvi_${timestamp}.${extension}`;
      const fileURL = URL.createObjectURL(data); // Create a URL for the Blob
      const link = document.createElement('a');
      link.href = fileURL; // Set the URL to the Blob
      link.download = fileName; // Set a default file name for the download
      link.click(); // Trigger the download
    });
  }

  private getExtensionFromMimeType(mimeType: string): string {
    const map: Record<string, string> = {
      'application/pdf': 'pdf',
      'application/msword': 'doc',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        'docx',
      'application/vnd.ms-excel': 'xls',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':
        'xlsx',
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/gif': 'gif',
      'application/zip': 'zip',
      'text/plain': 'txt',
      'text/csv': 'csv',
    };
    return map[mimeType] || 'bin';
  }
}
