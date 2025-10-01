import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { TimeFormatPipe } from '../time-format.pipe';
import { TimeFormattedPipe } from '../time-formatted.pipe';
import { vehicleService } from '../services/vehicle.service';
import { reportService } from '../services/report.service';

@Component({
  selector: 'app-vehicle-history',
  imports: [
    NavBarComponent,
    NavBarMainComponent,
    CommonModule,
    FormsModule,
    NgSelectModule,
    TimeFormattedPipe,
    TimeFormatPipe,
  ],
  templateUrl: './vehicle-history.component.html',
  styleUrl: './vehicle-history.component.css',
})
export class VehicleHistoryComponent {
  vehicleService = inject(vehicleService);
  reportsService = inject(reportService);

  inspectionData = signal<any>(null);
  vehicleData = signal<any>(null);

  selectedVehicleId: string = '';
  allVerifications: any[] = []; // original list
  filteredVerifications: any[] = []; // filtered list

  currentPage = 1;

  pageSize = 10;

  totalPage = 1;

  constructor() {
    this.vehicleService.getAllVehicles(1, 3000).subscribe((data: any) => {
      const vehicles = data.data;
      this.vehicleData.set(data.data);
      if (vehicles.length > 0) {
        this.selectedVehicleId = vehicles[0].id;
        this.onAssetFilterChange();
      }
    });
  }

  onAssetFilterChange() {
    if (this.selectedVehicleId) {
      this.filteredVerifications = this.allVerifications.filter((v) =>
        v.details.some((d: any) => d.id == this.selectedVehicleId)
      );
      console.log('this.filteredVerifications', this.filteredVerifications);
      this.populateData();
    } else {
      this.filteredVerifications = [...this.allVerifications];
    }
  }

  populateData() {
    this.reportsService
      .getInspectionByVehicleId(this.selectedVehicleId, 1, 10)
      .subscribe((data: any) => {
        this.inspectionData.set(data.data);
      });
  }

  getPaginatedInspectionData(page = 1, pageSize = 10) {
    this.reportsService
      .getInspectionByVehicleId(this.selectedVehicleId, page, pageSize)
      .subscribe((data: any) => {
        this.inspectionData.set(data.data);
        this.currentPage = data.current_page;
        this.totalPage = data.last_page;
      });
  }
}
