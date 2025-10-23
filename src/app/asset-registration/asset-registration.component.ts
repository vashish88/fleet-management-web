import { Component, Inject, PLATFORM_ID } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { assetService } from '../services/assets.service';
import { AlertService } from '../alert.service';
import { ModalService } from '../modal.service';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { vehicleService } from '../services/vehicle.service';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import {
  ConfirmDialogComponent,
  ConfirmDialogData,
} from '../shared/confirm-dialog/confirm-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { siteService } from '../services/site.service';
import { DataStoreService } from '../services/data-store.service';

@Component({
  selector: 'app-asset-registration',
  imports: [
    ReactiveFormsModule,
    NavBarMainComponent,
    NavBarComponent,
    CommonModule,
    FormsModule,
  ],
  templateUrl: './asset-registration.component.html',
  styleUrls: ['./asset-registration.component.css'],
})
export class AssetRegistrationComponent {
  selectedFile: File | null = null;
  isLoading: boolean = false;
  assets: any[] = [];
  vehicles: any[] = [];
  register: boolean = true;
  selectedAssetId: any;
  contracts: any;
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;
  searchTerm: string = '';

  assetForm = new FormGroup({
    obu_id: new FormControl(''),
    name: new FormControl(''),
    status: new FormControl(''),
    contract_id: new FormControl(''),
    pdf_upload_istimara: new FormControl<File | null>(null),
    pdf_upload_insurance: new FormControl<File | null>(null),
    pdf_upload_operating_cards: new FormControl<File | null>(null),
    pdf_upload_mpvi: new FormControl<File | null>(null),
    istimara_expiry_date: new FormControl(''),
    operating_card_expiry_date: new FormControl(''),
    insurance_expiry_date: new FormControl(''),
    mpvi_expiry_date: new FormControl(''),
  });

  constructor(
    @Inject(PLATFORM_ID) private platformId: any,
    private assetService: assetService,
    private alertService: AlertService,
    private vehicleService: vehicleService,
    private siteService: siteService,
    private dataStore: DataStoreService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.getAssets();
        this.getVehicles();
        this.getAllSites();
      }, 0);
    }
  }

  // Handle file change event and store the file
  onFileChange1(event: any): void {
    const file = event.target.files[0]; // Get the first selected file
    if (file) {
      this.assetForm.patchValue({
        pdf_upload_istimara: file, // Update form control with the selected file
      });
    }
  }

  onFileChange2(event: any): void {
    const file = event.target.files[0]; // Get the first selected file
    if (file) {
      this.assetForm.patchValue({
        pdf_upload_insurance: file, // Update form control with the selected file
      });
    }
  }

  onFileChange3(event: any): void {
    const file = event.target.files[0]; // Get the first selected file
    if (file) {
      this.assetForm.patchValue({
        pdf_upload_operating_cards: file, // Update form control with the selected file
      });
    }
  }

  onFileChange4(event: any): void {
    const file = event.target.files[0]; // Get the first selected file
    if (file) {
      this.assetForm.patchValue({
        pdf_upload_mpvi: file, // Update form control with the selected file
      });
    }
  }

  registerAsset() {
    // Create FormData to send both file and form data
    const formData = new FormData();

    // Append other form fields to FormData
    formData.append('obu_id', this.assetForm.get('obu_id')?.value || '');
    formData.append('name', this.assetForm.get('name')?.value || '');
    formData.append('status', this.assetForm.get('status')?.value || '');
    formData.append(
      'contract_id',
      this.assetForm.get('contract_id')?.value || ''
    );

    formData.append(
      'istimara_expiry_date',
      this.assetForm.get('istimara_expiry_date')?.value || ''
    );
    formData.append(
      'operating_card_expiry_date',
      this.assetForm.get('operating_card_expiry_date')?.value || ''
    );
    formData.append(
      'insurance_expiry_date',
      this.assetForm.get('insurance_expiry_date')?.value || ''
    );
    formData.append(
      'mpvi_expiry_date',
      this.assetForm.get('mpvi_expiry_date')?.value || ''
    );

    const file1 = this.assetForm.get('pdf_upload_istimara')?.value;
    const file2 = this.assetForm.get('pdf_upload_insurance')?.value;
    const file3 = this.assetForm.get('pdf_upload_operating_cards')?.value;
    const file4 = this.assetForm.get('pdf_upload_mpvi')?.value;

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

    // Send the request with FormData
    this.assetService.createAsset(formData).subscribe({
      next: (response) => {
        this.alertService.showAlert({
          type: 'success',
          message: 'Successfully registered!',
        });
        this.getAssets(this.currentPage, this.pageSize);
        this.assetForm.reset();
      },
      error: (error) => {
        this.alertService.showAlert({
          type: 'error',
          message:
            error.error.exception ==
            'Illuminate\\Database\\UniqueConstraintViolationException'
              ? 'Asset ID already exists'
              : 'Unkown Error',
        });
      },
    });
  }

  edit(data: any, event: MouseEvent) {
    this.register = false;
    event.preventDefault();
    this.assetForm.get('obu_id')?.setValue(data.obu_id);
    this.assetForm.get('name')?.setValue(data.name);
    this.assetForm.get('status')?.setValue(data.status);
    this.assetForm.get('contract_id')?.setValue(data.contract_id);
    this.assetForm
      .get('insurance_expiry_date')
      ?.setValue(data.insurance_expiry_date);
    this.assetForm
      .get('istimara_expiry_date')
      ?.setValue(data.istimara_expiry_date);
    this.assetForm
      .get('operating_card_expiry_date')
      ?.setValue(data.operating_card_expiry_date);
    this.assetForm.get('mpvi_expiry_date')?.setValue(data.mpvi_expiry_date);
    this.selectedAssetId = data.id;
  }

  delete(data: any, event: MouseEvent) {
    event.preventDefault();
    const dialogData: ConfirmDialogData = {
      title: 'Delete Confirmation',
      message: `Are you sure you want to delete asset "${data.obu_id}"?`,
      confirmText: 'DELETE',
      cancelText: 'CANCEL',
    };
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: dialogData,
      panelClass: 'custom-dialog-container',
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.assetService.delete(data.id).subscribe({
          next: (response) => {
            this.alertService.showAlert({
              type: 'success',
              message: 'Successfully deleted!',
            });
            this.getAssets(this.currentPage, this.pageSize);
            this.assetForm.reset();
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

  updateAsset() {
    // Create FormData to send both file and form data
    const formData = new FormData();

    // Append other form fields to FormData
    formData.append('obu_id', this.assetForm.get('obu_id')?.value || '');
    formData.append('name', this.assetForm.get('name')?.value || '');
    formData.append('status', this.assetForm.get('status')?.value || '');
    formData.append(
      'contract_id',
      this.assetForm.get('contract_id')?.value || ''
    );

    formData.append(
      'istimara_expiry_date',
      this.assetForm.get('istimara_expiry_date')?.value || ''
    );
    formData.append(
      'operating_card_expiry_date',
      this.assetForm.get('operating_card_expiry_date')?.value || ''
    );
    formData.append(
      'insurance_expiry_date',
      this.assetForm.get('insurance_expiry_date')?.value || ''
    );
    formData.append(
      'mpvi_expiry_date',
      this.assetForm.get('mpvi_expiry_date')?.value || ''
    );

    const file1 = this.assetForm.get('pdf_upload_istimara')?.value;
    const file2 = this.assetForm.get('pdf_upload_insurance')?.value;
    const file3 = this.assetForm.get('pdf_upload_operating_cards')?.value;
    const file4 = this.assetForm.get('pdf_upload_mpvi')?.value;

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

    this.assetService.updateAsset(formData, this.selectedAssetId).subscribe({
      next: (response) => {
        console.log('Success:', response);
        this.getAssets(this.currentPage, this.pageSize);
        this.assetForm.reset();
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

  searchAssets() {
    this.getAssets(1, this.pageSize, this.searchTerm);
  }
  // Get assets from the service
  getAssets(
    page: number = 1,
    size: number = this.pageSize,
    searchTerm: string = this.searchTerm
  ) {
    this.isLoading = true;
    this.assetService.getAllAssets(page, size, searchTerm).subscribe({
      next: (res) => {
        this.assets = res.data;
        this.totalPages = res.last_page;
        this.isLoading = false;
        this.currentPage = res.current_page;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  // Get vehicles from the service
  getVehicles() {
    this.isLoading = true;

    this.vehicleService.getAllVehicles(1, 100).subscribe({
      next: (response) => {
        this.vehicles = response.data;
        this.isLoading = false;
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
    this.assetService.downloadPdfistimara(data.id).subscribe((data: Blob) => {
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
    this.assetService.downloadPdfinsurance(data.id).subscribe((data: Blob) => {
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
    this.assetService.downloadPdfcard(data.id).subscribe((data: Blob) => {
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
    this.assetService.downloadPdfmpvi(data.id).subscribe((data: Blob) => {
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
