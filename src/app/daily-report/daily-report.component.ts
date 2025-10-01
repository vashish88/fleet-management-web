import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { TimeFormatPipe } from '../time-format.pipe';
import { TimeFormattedPipe } from '../time-formatted.pipe';
import { reportService } from '../services/report.service';

@Component({
  selector: 'app-daily-report',
  imports: [
    NavBarComponent,
    NavBarMainComponent,
    CommonModule,
    FormsModule,
    NgSelectModule,
    TimeFormattedPipe,
    TimeFormatPipe,
  ],
  templateUrl: './daily-report.component.html',
  styleUrl: './daily-report.component.css',
})
export class DailyReportComponent {
  formService = inject(reportService);
  monthlyVerificationData = signal<any>(null);
  jobCardData = signal<any>(null);
  maintenanceData = signal<any>(null);
  workOrderData = signal<any>(null);
  schedulerData = signal<any>(null);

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

  populateData() {
    this.formService.getDailyMaintenance(1, 10).subscribe((response) => {
      this.maintenanceData.set(response.data);
    });

    this.formService.getDailyJobCard(1, 10).subscribe((response) => {
      this.jobCardData.set(response.data);
    });

    this.formService.getDailyMonthlyAsset(1, 10).subscribe((response) => {
      this.monthlyVerificationData.set(response.data);
    });

    this.formService.getDailyWorkOrder(1, 10).subscribe((response) => {
      this.workOrderData.set(response.data);
    });

    this.formService.getDailyScheduler(1, 10).subscribe((response) => {
      this.schedulerData.set(response.data);
    });
  }

  // Sample: returns paginated data for Maintenance
  getPaginatedMaintenanceData(page = 1, size = 10) {
    this.formService.getDailyMaintenance(page, size).subscribe((response) => {
      this.maintenanceData.set(response.data);
      this.currentPage.maintenance = response.current_page;
      this.totalPage.maintenance = response.last_page;
    });
  }

  getPaginatedJobCardData(page = 1, size = 10) {
    this.formService.getDailyJobCard(page, size).subscribe((response) => {
      this.jobCardData.set(response.data);
      this.currentPage.jobCard = response.current_page;
      this.totalPage.jobCard = response.last_page;
    });
  }

  getPaginatedMonthlyData(page = 1, size = 10) {
    this.formService.getDailyMonthlyAsset(page, size).subscribe((response) => {
      this.monthlyVerificationData.set(response.data);
      this.currentPage.monthly = response.current_page;
      this.totalPage.monthly = response.last_page;
    });
  }

  getPaginatedWorkOrderData(page = 1, size = 10) {
    this.formService.getDailyWorkOrder(page, size).subscribe((response) => {
      this.workOrderData.set(response.data);
      this.currentPage.workOrder = response.current_page;
      this.totalPage.workOrder = response.last_page;
    });
  }

  getPaginatedSchedulerData(page = 1, size = 10) {
    this.formService.getDailyScheduler(page, size).subscribe((response) => {
      this.schedulerData.set(response.data);
      this.currentPage.scheduler = response.current_page;
      this.totalPage.scheduler = response.last_page;
    });
  }
}
