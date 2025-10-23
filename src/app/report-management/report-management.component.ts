import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  Inject,
  OnInit,
  PLATFORM_ID,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ModalService } from '../modal.service';
import { AlertService } from '../alert.service';
import { reportService } from '../services/report.service';
import { FormsModule } from '@angular/forms';
import { response } from 'express';
import { title } from 'process';
import { assetService } from '../services/assets.service';
import { siteService } from '../services/site.service';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { InspectionStatusPipe } from '../inspection-status.pipe';
import { userService } from '../services/user.service';
import { TimeFormatPipe } from '../time-format.pipe';
import { forkJoin, tap } from 'rxjs';
import { ActivatedRoute } from '@angular/router';

export interface report {
  id: string;
  title: string;
  report_type: string;
}

interface reportCategories {
  name: string;
  key: string;
  reports: report[];
}

@Component({
  selector: 'app-report-management',
  imports: [
    NavBarComponent,
    NavBarMainComponent,
    CommonModule,
    FormsModule,
    InspectionStatusPipe,
    TimeFormatPipe,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './report-management.component.html',
  styleUrl: './report-management.component.css',
})
export class ReportManagementComponent implements OnInit {
  jobReport: any = {};
  prestartReport: any = {};
  maintenanceReport: any = {};
  verificationReport: any = {};
  workOrderReport: any = {};
  schedulerReport: any = {};
  fleet_manager_id: any;

  //search things
  prestartPlate: string = '';
  prestartDriver: string = '';
  prestartDate: string = '';

  maintenanceStart: any;
  maintenanceEnd: any;
  maintenaceAssetNumber: any;

  jobCardDate: any;
  jobCardAssetNumber: any;

  workOrderDate: any;
  workOrderAssetNumber: any;

  schedulerDate: any;
  schedulerDriver: any;
  schedulerAssetNumber: any;

  modalRef: any;
  verificationDate: any;

  //dropdowns
  contracts: any;
  assets: any;
  users: any;

  //images
  signatureUrl: SafeUrl | null = null;
  signatureMaintenaceUrl: SafeUrl | null = null;

  edit(arg0: any) {
    throw new Error('Method not implemented.');
  }
  delete(arg0: any) {
    throw new Error('Method not implemented.');
  }
  @ViewChild('reportDetailsModal') jobModal?: ElementRef;
  @ViewChild('reportPrestartModal')
  prestartModal?: ElementRef;
  @ViewChild('reportMaintenanceModal')
  maintenanceModal?: ElementRef;
  @ViewChild('reportAssetVerificationModal') verificationModal?: ElementRef;
  @ViewChild('reportWorkOrderModal') reportWorkOrderModal?: ElementRef;
  @ViewChild('reportSchedulerModal') reportSchedulerModal?: ElementRef;

  searchQuery: string = '';
  selectedReport: any = null;
  reportType: string = '';
  selectedCategory: any;
  selectedSubcategory: any;
  searchTerm: string = '';

  prestarts: any;
  maintenances: any;
  jobcards: any;
  monthlyassets: any;
  workorders: any;
  schedulers: any;

  photos = []; // Your API response will go here
  selectedImage: string | null = null;

  filters: { [key: string]: boolean } = {
    inspection: true,
    assetsManagement: true,
    maintenance: true,
    paperwork: true,
  };

  filteredAssets: { [key: number]: any[] } = {};

  reportCategories = [
    {
      name: 'Inspection',
      subcategories: [
        { name: 'Prestart', key: 'Prestart', reports: [] },
        { name: 'Maintenance Inspection', key: 'maintenance', reports: [] },
        { name: 'Job Card', key: 'job', reports: [] },
        {
          name: 'Monthly Asset Verification',
          key: 'monthly_asset',
          reports: [],
        },
      ],
    },
    {
      name: 'Maintenances',
      subcategories: [{ name: 'Work Order' }, { name: 'Scheduler' }],
    },
  ];

  item: any;
  selectedId!: number;
  constructor(
    @Inject(PLATFORM_ID) private platformId: any,
    private reportService: reportService,
    private alertService: AlertService,
    private modalService: ModalService,
    private assetService: assetService,
    private contractService: siteService,
    private sanitizer: DomSanitizer,
    private userService: userService,
    private route: ActivatedRoute
  ) {}
  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.getContracts();
        this.getAllUsers();
        this.getAssets();
      }, 0);
      this.getAllReports().then(() => {
        this.route.queryParams.subscribe((params) => {
          const modalType = params['modal'];
          const id = +params['id'];

          if (modalType && id) {
            this.tryOpenModal(modalType, id);
          }
        });
      });
    }
    if (this.reportCategories.length > 0) {
      this.selectedCategory = this.reportCategories[0].subcategories[0];
    }
    this.prestartReport.user = {};
    this.prestartReport.vehicle = {};
    this.selectSubcategory(this.reportCategories[0], {
      name: 'Prestart',
      key: 'Prestart',
      reports: [],
    });
  }

  getAllUsers() {
    this.userService.getAllUsers(1, 100).subscribe((response) => {
      this.users = response.data;
    });
  }

  onAssetChange(assetId: number) {
    this.workOrderReport.asset = this.assets.find((a: any) => a.id === assetId);
  }

  selectCategory(category: any) {
    this.selectedCategory = category;
    this.selectedSubcategory = null; // Reset subcategory
  }

  selectSubcategory(category: any, subcategory: any) {
    this.selectedCategory = category;
    this.selectedSubcategory = subcategory;
    this.resetSearchJobCard();
    this.resetSearchMaintenace();
    this.resetSearchPrestart();
    this.resetSearchScheduler();
    this.resetSearchVerification();
    this.resetSearchWorkOrder();
  }

  viewReport(type: any, reportId: string) {
    console.log(type);
    if (type == 'prestart') {
      this.reportType = 'prestart';
      this.reportService.getInspectionsById(reportId).subscribe((data) => {
        this.selectedReport = data;
        // @ts-ignore
        jQuery(this.modal?.nativeElement).modal('show');
      });
    }

    if (type == 'maintenance') {
      this.reportType = 'maintenance';
      this.reportService.getMaintenanceById(reportId).subscribe((data) => {
        this.selectedReport = data;
        // @ts-ignore
        jQuery(this.modal?.nativeElement).modal('show');
      });
    }

    if (type == 'monthly_asset') {
      this.reportType = 'monthly_asset';
      this.reportService.getMonthlyById(reportId).subscribe((data) => {
        this.selectedReport = data;
        // @ts-ignore
        jQuery(this.modal?.nativeElement).modal('show');
      });
    }
  }

  async getAllReports() {
    return new Promise<void>((resolve) => {
      forkJoin({
        inspections: this.reportService.getAllInspections(),
        maintenances: this.reportService.getAllMaintenance(),
        monthly: this.reportService.getAllMonthly(),
        jobcards: this.reportService.getAllJobcard(),
        workorders: this.reportService.getAllWorkOrder(),
        schedulers: this.reportService.getAllSchedulers(),
      }).subscribe((results) => {
        // Prestart
        this.prestarts = results.inspections.data;
        const updatedInspections = this.prestarts.map((inspection: any) => ({
          ...inspection,
          title: 'Prestart Inspection Report Id',
          report_type: 'prestart',
        }));
        this.assignReportsToSubcategory('prestart', updatedInspections);

        // Maintenance
        this.maintenances = results.maintenances.data;
        const updatedMaintenance = this.maintenances.map((m: any) => ({
          ...m,
          title: 'Maintenance Report Id',
          report_type: 'maintenance',
        }));
        this.assignReportsToSubcategory('maintenance', updatedMaintenance);

        // Monthly Asset
        this.monthlyassets = results.monthly.data;
        const updatedMonthly = this.monthlyassets.map((m: any) => ({
          ...m,
          title: 'Monthly Asset Verification Id',
          report_type: 'monthly_asset',
        }));
        this.assignReportsToSubcategory('monthly_asset', updatedMonthly);

        // Jobcards
        this.jobcards = results.jobcards.data;
        const updatedJobcards = this.jobcards.map((jc: any) => ({
          ...jc,
          title: 'Job Card Id',
          report_type: 'job',
        }));
        this.assignReportsToSubcategory('job', updatedJobcards);

        // Work Orders
        this.workorders = results.workorders.map((wo: any) => ({
          ...wo,
          title: 'Work Order Id',
          report_type: 'workorder',
        }));

        // Schedulers
        this.schedulers = results.schedulers.map((s: any) => ({
          ...s,
          title: 'Scheduler Id',
          report_type: 'scheduler',
          time_of_the_form: s.time_of_the_form
            ? new Date(s.time_of_the_form)
                .toISOString()
                .slice(0, 19)
                .replace('T', ' ')
            : null,
          date: s.date ? s.date.split('T')[0] : null,
        }));

        resolve(); // 👈 finished loading all reports
      });
    });
  }

  resetSearchPrestart() {
    this.prestartPlate = '';
    this.prestartDate = '';
    this.prestartDriver = '';

    this.searchPrestart();
  }

  searchPrestart() {
    this.reportService
      .getAllInspections(
        this.prestartPlate,
        this.prestartDate,
        this.prestartDriver
      )
      .subscribe((inspections) => {
        this.prestarts = inspections.data;
        const updatedInspections = inspections.data.map((inspection: any) => ({
          ...inspection,
          title: 'Prestart Inspection Report Id',
          report_type: 'prestart',
        }));

        this.assignReportsToSubcategory('prestart', updatedInspections);
      });
  }

  resetSearchMaintenace() {
    this.maintenanceStart = '';
    this.maintenanceEnd = '';
    this.maintenaceAssetNumber = '';
    this.searchMaintenace();
  }

  searchMaintenace() {
    this.reportService
      .getAllMaintenance(
        this.maintenanceStart,
        this.maintenanceEnd,
        this.maintenaceAssetNumber
      )
      .subscribe((maintenances) => {
        this.maintenances = maintenances.data;
        const updatedMaintenance = maintenances.data.map(
          (maintenance: any) => ({
            ...maintenance,
            title: 'Maintenance Report Id',
            report_type: 'maintenance',
          })
        );

        this.assignReportsToSubcategory('maintenance', updatedMaintenance);
      });
  }

  resetSearchVerification() {
    this.verificationDate = '';
    this.searchVerification();
  }

  searchVerification() {
    this.reportService
      .getAllMonthly(this.verificationDate)
      .subscribe((response) => {
        this.monthlyassets = response.data;
        const updatedMonthlyAsset = response.data.map((maintenance: any) => ({
          ...maintenance,
          title: 'Monthly Asset Verification Id',
          report_type: 'monthly_asset',
        }));

        this.assignReportsToSubcategory('monthly_asset', updatedMonthlyAsset);
      });
  }

  resetSearchJobCard() {
    this.jobCardDate = '';
    this.jobCardAssetNumber = '';
    this.searchJobCard();
  }

  searchJobCard() {
    this.reportService
      .getAllJobcard(this.jobCardDate, this.jobCardAssetNumber)
      .subscribe((response) => {
        this.jobcards = response.data;
        const updatedJobcard = response.data.map((maintenance: any) => ({
          ...maintenance,
          title: 'Job Card Id',
          report_type: 'job',
        }));

        this.assignReportsToSubcategory('job', updatedJobcard);
      });
  }

  resetSearchWorkOrder() {
    this.workOrderDate = '';
    this.workOrderAssetNumber = '';
    this.searchWorkOrder();
  }

  searchWorkOrder() {
    this.reportService
      .getAllWorkOrder(this.workOrderDate, this.workOrderAssetNumber)
      .subscribe((response) => {
        this.workorders = response;
        const updatedWorkOrders = response.map((workO: any) => ({
          ...workO,
          title: 'Worder Order Id',
          report_type: 'workorder',
        }));
      });
  }

  resetSearchScheduler() {
    this.schedulerDate = '';
    this.schedulerAssetNumber = '';
    this.schedulerDriver = '';
    this.searchScheduler();
  }

  searchScheduler() {
    this.reportService
      .getAllSchedulers(
        this.schedulerDate,
        this.schedulerAssetNumber,
        this.schedulerDriver
      )
      .subscribe((response) => {
        this.schedulers = response.data;
        const updatedWorkOrders = response.data.map((workO: any) => ({
          ...workO,
          title: 'Scheduler Id',
          report_type: 'scheduler',
        }));
      });
  }

  assignReportsToSubcategory(key: string, reports: any[]) {
    this.reportCategories.forEach((category) => {
      category.subcategories?.forEach((subcategory: any) => {
        if (subcategory.key === key) {
          subcategory.reports = [...(subcategory.reports || []), ...reports];
        }
      });
    });
  }

  savePrestart() {
    this.prestartReport.photos = [];
    this.reportService
      .saveInspectionForm(this.prestartReport.id, this.prestartReport)
      .subscribe((data) => {
        this.getAllReports();
        this.prestartReport = data;
      });
  }

  saveJobCard() {
    // if (!this.jobReport?.id) {
    //   this.alertService.error('Missing report ID.');
    //   return;
    // }
    // this.reportService.updateJobCard(this.jobReport.id, this.jobReport).subscribe({
    //   next: (updated) => {
    //     this.alertService.success('Job Card updated successfully.');
    //     // Update the job card in the UI
    //     const index = this.jobcards.findIndex((j: any) => j.id === this.jobReport.id);
    //     if (index !== -1) {
    //       this.jobcards[index] = updated.data;
    //     }
    //     // Optionally close the modal
    //     this.closeModal();
    //   },
    //   error: (err) => {
    //     console.error(err);
    //     this.alertService.error('Failed to update Job Card.');
    //   }
    // });
  }

  saveWorkOrder() {
    this.reportService
      .saveWorkOrder(this.workOrderReport.id, this.workOrderReport)
      .subscribe((data) => {
        this.getAllReports();
        this.workOrderReport = data;
      });
  }

  saveScheduler() {
    this.reportService
      .saveScheduler(this.schedulerReport.id, this.schedulerReport)
      .subscribe((data) => {
        this.getAllReports();
        //this.schedulerReport = data.data;
      });
  }

  saveMaintenance() {
    this.reportService
      .saveMaintenanceForm(this.maintenanceReport.id, this.maintenanceReport)
      .subscribe((data) => {
        this.getAllReports();
        this.maintenanceReport = data;
      });
  }

  saveVerification() {
    this.reportService
      .saveAssetVerification(
        this.verificationReport.id,
        this.verificationReport
      )
      .subscribe((data) => {
        this.getAllReports();
        this.verificationReport = data;
      });
  }

  addVerificationDetail() {
    this.verificationReport.details.push({
      id: null,
      monthly_asset_verification_id: this.verificationReport.id,
      asset_id: '',
      description_asset: '',
      tagged: '',
      used_or_spare: '',
      working_condition: '',
      comment: '',
      asset_health_rating: '',
      created_at: null,
      updated_at: null,
    });
  }

  removeVerificationDetail(index: number) {
    this.verificationReport.details.splice(index, 1);
  }

  onAssetVerificationChange(detail: any) {
    const selected = this.assets.find(
      (asset: any) => asset.id === parseInt(detail.asset_id)
    );
    if (selected) {
      detail.description_asset = selected.name;
    } else {
      detail.description_asset = '';
    }
  }

  openPrestartModal(report: any) {
    this.reportType = 'prestart';
    this.prestartReport = { ...report };
    this.prestartReport.inspection_date = this.formatDate(
      report.inspection_date
    );
    this.loadInspectionSignature();
    this.selectedReport = this.prestartReport;

    // Open modal
    // @ts-ignore
    jQuery(this.prestartModal?.nativeElement).modal('show');
  }

  openJobCardModal(report: any) {
    console.log('Opening Job Card Modal...', report);
    this.reportType = 'job';
    this.jobReport = { ...report }; // Clone to avoid direct mutation
    this.selectedReport = this.jobReport;

    // Open modal
    // @ts-ignore
    jQuery(this.jobModal?.nativeElement).modal('show');
  }

  openMaintenanceInspectionModal(report: any) {
    console.log('Opening Job Card Modal...', report);
    this.reportType = 'maintenance';
    this.maintenanceReport = { ...report }; // Clone to avoid direct mutation
    this.selectedReport = this.maintenanceReport;
    this.loadMaintenanceSignature();

    // Open modal
    // @ts-ignore
    jQuery(this.maintenanceModal?.nativeElement).modal('show');
  }

  openAssetVerificationModal(report: any) {
    console.log('Opening Job Card Modal...', report);
    this.reportType = 'maintenance';
    this.verificationReport = { ...report }; // Clone to avoid direct mutation
    this.selectedReport = this.verificationReport;

    // Open modal
    // @ts-ignore
    jQuery(this.verificationModal?.nativeElement).modal('show');
  }

  openWorkOrderModal(report: any) {
    this.reportType = 'workorder';
    this.workOrderReport = { ...report }; // Clone to avoid direct mutation
    this.selectedReport = this.workOrderReport;

    // Open modal
    // @ts-ignore
    jQuery(this.reportWorkOrderModal?.nativeElement).modal('show');
  }

  openSchedulerModal(report: any) {
    console.log('Opening Job Card Modal...', report);
    this.reportType = 'scheduler';
    this.schedulerReport = { ...report }; // Clone to avoid direct mutation
    this.selectedReport = this.schedulerReport;

    // Open modal
    // @ts-ignore
    jQuery(this.reportSchedulerModal?.nativeElement).modal('show');
  }

  tryOpenModal(type: string, id: number) {
    switch (type.toLowerCase()) {
      case 'inspection':
        this.waitForDataAndOpen(
          this.prestarts,
          id,
          this.openPrestartModal.bind(this)
        );
        break;
      case 'heavy-vehicle-service':
        this.waitForDataAndOpen(
          this.maintenances,
          id,
          this.openMaintenanceInspectionModal.bind(this)
        );
        break;
      case 'jobcard':
        this.waitForDataAndOpen(
          this.jobcards,
          id,
          this.openJobCardModal.bind(this)
        );
        break;
      case 'monthly-asset-verification':
        this.waitForDataAndOpen(
          this.monthlyassets,
          id,
          this.openAssetVerificationModal.bind(this)
        );
        break;
      case 'scheduler':
        this.waitForDataAndOpen(
          this.schedulers,
          id,
          this.openSchedulerModal.bind(this)
        );
        break;
      case 'workorder':
        this.waitForDataAndOpen(
          this.workorders,
          id,
          this.openWorkOrderModal.bind(this)
        );
        break;
    }
  }

  waitForDataAndOpen(
    collection: any[],
    id: number,
    openFn: (item: any) => void
  ) {
    const interval = setInterval(() => {
      const item = collection?.find((r) => r.id === id);
      if (item) {
        clearInterval(interval);
        openFn(item);
      }
    }, 200);
  }

  closeModal() {
    // @ts-ignore
    jQuery(this.jobModal?.nativeElement).modal('hide');
  }

  closePrestartModal() {
    // @ts-ignore
    jQuery(this.prestartModal?.nativeElement).modal('hide');
  }

  closeMaintenanceModal() {
    // @ts-ignore
    jQuery(this.maintenanceModal?.nativeElement).modal('hide');
  }

  closeVerificationModal() {
    // @ts-ignore
    jQuery(this.verificationModal?.nativeElement).modal('hide');
  }

  closeWorkOrderModal() {
    // @ts-ignore
    jQuery(this.reportWorkOrderModal?.nativeElement).modal('hide');
  }

  closeSchedulerModal() {
    // @ts-ignore
    jQuery(this.reportSchedulerModal?.nativeElement).modal('hide');
  }

  onFileSelected(event: any, field: string): void {
    const file: File = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.maintenanceReport[field] = reader.result;
      };
      reader.readAsDataURL(file); // This will convert image to base64 string
    }
  }

  getAssets() {
    this.assetService.getAllAssets(1, 100).subscribe((res) => {
      this.assets = res.data;
    });
  }

  getContracts() {
    this.contractService.getAllSites(1, 100).subscribe((res) => {
      this.contracts = res.data;
    });
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toISOString().split('T')[0]; // Returns "YYYY-MM-DD"
  }

  loadInspectionSignature() {
    const id = this.prestartReport.id;
    const endpoint = `/inspections/${id}/signature/download`;

    this.reportService.downloadInspectionSignature(id).subscribe({
      next: (blob: any) => {
        const url = URL.createObjectURL(blob);
        console.log(url);
        this.signatureUrl = this.sanitizer.bypassSecurityTrustUrl(url);
      },
      error: (err) => {
        console.error('Error loading signature image:', err);
      },
    });
  }

  loadMaintenanceSignature() {
    const id = this.maintenanceReport.id;

    this.reportService.downloadMaintenanceSignature(id).subscribe({
      next: (blob: any) => {
        const url = URL.createObjectURL(blob);
        console.log(url);
        this.signatureMaintenaceUrl =
          this.sanitizer.bypassSecurityTrustUrl(url);
      },
      error: (err) => {
        console.error('Error loading signature image:', err);
      },
    });
  }

  getDownloadUrl(id: any) {
    this.reportService.downloadInspectionPhoto(id).subscribe((blob) => {
      const blobUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.click();
      window.URL.revokeObjectURL(blobUrl);
    });
  }

  extractFileName(path: string): string {
    return path.split('/').pop() || 'download.png';
  }

  addDetail() {
    if (!this.workOrderReport.details) {
      this.workOrderReport.details = [];
    }

    this.workOrderReport.details.push({
      item_number: '',
      quantity: '',
      priority: 'Low',
    });
  }

  removeDetail(index: number) {
    this.workOrderReport.details.splice(index, 1);
  }

  //Scheduler Methods
  updateDriverObject(driverId: number) {
    this.schedulerReport.driver = this.users.find(
      (d: any) => d.id === driverId
    );
  }

  updateAssetObject(assetId: number) {
    this.schedulerReport.asset = this.assets.find((a: any) => a.id === assetId);
  }

  downloadPrestart() {
    this.reportService
      .getPrestartExcel(
        this.prestartDate,
        this.prestartDate,
        this.prestartPlate,
        this.prestartDriver
      )
      .pipe(this.downloadFile('prestart-report.xlsx'))
      .subscribe();
  }

  downloadMaintenance() {
    this.reportService
      .getMaintenanceExcel(
        this.maintenanceStart,
        this.maintenanceEnd,
        this.maintenaceAssetNumber
      )
      .pipe(this.downloadFile('maintenance-report.xlsx'))
      .subscribe();
  }

  downloadWorkOrder() {
    this.reportService
      .getWorkOrderExcel(this.workOrderDate, this.workOrderAssetNumber)
      .pipe(this.downloadFile('work-order-report.xlsx'))
      .subscribe();
  }

  downloadMonthlyAssets() {
    this.reportService
      .getMonthlyAssetExcel(this.verificationDate)
      .pipe(this.downloadFile('monthly-verification-report.xlsx'))
      .subscribe();
  }

  downloadJobCard() {}

  downloadScheduler() {
    this.reportService
      .getSchedulerExcel(
        this.schedulerDate,
        this.schedulerDriver,
        this.schedulerAssetNumber
      )
      .pipe(this.downloadFile('scheduler-report.xlsx'))
      .subscribe();
  }

  downloadFile(filename: string) {
    return tap((blob: Blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }
}
