import { Component, OnInit } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import { DriverService } from '../services/driver.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-driver-attendance-management',
  imports: [NavBarComponent, NavBarMainComponent, CommonModule, FormsModule],
  templateUrl: './driver-attendance-management.component.html',
  styleUrl: './driver-attendance-management.component.css',
})
export class DriverAttendanceManagementComponent implements OnInit {
  driverAttendances: any;
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;
  fromDate: string = '';
  toDate: string = '';
  searchTerm: string = '';
  constructor(private driverService: DriverService) {}

  ngOnInit() {
    this.getAllAttendances();
  }

  convertDecimalToTime(decimalHours: any): string {
    const hours = Math.floor(decimalHours);
    const minutes = Math.floor((decimalHours - hours) * 60);
    const seconds = Math.round(((decimalHours - hours) * 60 - minutes) * 60);

    return `${hours} Hr ${minutes} Mins ${seconds} Secs`;
  }

  getAllAttendances(page = 1, size = this.pageSize) {
    const params: any = {
      page,
      'page-size': size,
    };

    if (this.searchTerm) {
      params.search = this.searchTerm;
    }
    if (this.fromDate) {
      params.from_date = this.fromDate;
    }
    if (this.toDate) {
      params.to_date = this.toDate;
    }
    this.driverService.getAllAttendances(params).subscribe((data: any) => {
      this.driverAttendances = data;
      this.totalPages = data.last_page;
      this.currentPage = data.current_page;
    });
  }

  onDateFilterChange(): void {
    this.getAllAttendances(1, this.pageSize); // Reset to page 1 on filter
  }

  exportData() {
    this.driverService.downloadExcel().subscribe((data: Blob) => {
      const blob = new Blob([data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'driver-attendance.xlsx'; // <-- file name
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    });
  }

  resetFilter() {
    this.searchTerm = '';
    this.toDate = '';
    this.fromDate = '';
    this.getAllAttendances();
  }
}
