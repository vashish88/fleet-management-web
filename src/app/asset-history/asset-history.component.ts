import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { assetService } from '../services/assets.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { reportService } from '../services/report.service';
import { TimeFormattedPipe } from '../time-formatted.pipe';
import { TimeFormatPipe } from '../time-format.pipe';

@Component({
  selector: 'app-asset-history',
  imports: [
    NavBarComponent,
    NavBarMainComponent,
    CommonModule,
    FormsModule,
    NgSelectModule,
    TimeFormattedPipe,
    TimeFormatPipe,
  ],
  templateUrl: './asset-history.component.html',
  styleUrl: './asset-history.component.css',
})
export class AssetHistoryComponent {
  assetService = inject(assetService);
  assetData = signal<any>(null);

  formService = inject(reportService);
  monthlyVerificationData = signal<any>(null);
  jobCardData = signal<any>(null);
  maintenanceData = signal<any>(null);
  workOrderData = signal<any>(null);
  schedulerData = signal<any>(null);

  selectedAssetId: string = '';
  allVerifications: any[] = []; // original list
  filteredVerifications: any[] = []; // filtered list

  currentPage = {
    maintenance: 1,
    jobCard: 1,
    monthly: 1,
    workOrder: 1,
    scheduler: 1,
  };

  pageSize = {
    maintenance: 10,
    jobCard: 10,
    monthly: 10,
    workOrder: 10,
    scheduler: 10,
  };

  totalPage = {
    maintenance: 1,
    jobCard: 1,
    monthly: 1,
    workOrder: 1,
    scheduler: 1,
  };

  constructor() {
    this.assetService.getAllAssets(1, 100).subscribe((data) => {
      const assets = data.data;
      this.assetData.set(assets);

      if (assets.length > 0) {
        this.selectedAssetId = assets[0].id;
        this.onAssetFilterChange();
      }
    });
  }

  onAssetFilterChange() {
    if (this.selectedAssetId) {
      this.filteredVerifications = this.allVerifications.filter((v) =>
        v.details.some((d: any) => d.asset_id == this.selectedAssetId)
      );
      console.log('this.filteredVerifications', this.filteredVerifications);
      this.populateData();
    } else {
      this.filteredVerifications = [...this.allVerifications];
    }
  }

  populateData() {
    this.formService
      .getMaintenanceByAssetId(this.selectedAssetId, 1, 10)
      .subscribe((response) => {
        this.maintenanceData.set(response.data);
      });

    this.formService
      .getJobCardByAssetId(this.selectedAssetId, 1, 10)
      .subscribe((response) => {
        this.jobCardData.set(response.data);
      });

    this.formService
      .getMonthlyAssetVerification(this.selectedAssetId, 1, 10)
      .subscribe((response) => {
        this.monthlyVerificationData.set(response.data);
      });

    this.formService
      .getWorkOrderByAssetId(this.selectedAssetId, 1, 10)
      .subscribe((response) => {
        this.workOrderData.set(response.data);
      });

    this.formService
      .getSchedulerByAssetId(this.selectedAssetId, 1, 10)
      .subscribe((response) => {
        this.schedulerData.set(response.data);
      });
  }

  // Sample: returns paginated data for Maintenance
  getPaginatedMaintenanceData(page = 1, size = 10) {
    this.formService
      .getMaintenanceByAssetId(this.selectedAssetId, page, size)
      .subscribe((response) => {
        this.maintenanceData.set(response.data);
        this.currentPage.maintenance = response.current_page;
        this.totalPage.maintenance = response.last_page;
      });
  }

  getPaginatedJobCardData(page = 1, size = 10) {
    this.formService
      .getJobCardByAssetId(this.selectedAssetId, page, size)
      .subscribe((response) => {
        this.jobCardData.set(response.data);
        this.currentPage.jobCard = response.current_page;
        this.totalPage.jobCard = response.last_page;
      });
  }

  getPaginatedMonthlyData(page = 1, size = 10) {
    this.formService
      .getMonthlyAssetVerification(this.selectedAssetId, page, size)
      .subscribe((response) => {
        this.monthlyVerificationData.set(response.data);
        this.currentPage.monthly = response.current_page;
        this.totalPage.monthly = response.last_page;
      });
  }

  getPaginatedWorkOrderData(page = 1, size = 10) {
    this.formService
      .getWorkOrderByAssetId(this.selectedAssetId, page, size)
      .subscribe((response) => {
        this.workOrderData.set(response.data);
        this.currentPage.workOrder = response.current_page;
        this.totalPage.workOrder = response.last_page;
      });
  }

  getPaginatedSchedulerData(page = 1, size = 10) {
    this.formService
      .getSchedulerByAssetId(this.selectedAssetId, page, size)
      .subscribe((response) => {
        this.schedulerData.set(response.data);
        this.currentPage.scheduler = response.current_page;
        this.totalPage.scheduler = response.last_page;
      });
  }
}
