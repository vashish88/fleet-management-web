import { Routes } from '@angular/router';
import { AssetReportingComponent } from './asset-reporting/asset-reporting.component';
import { TrackingComponent } from './tracking/tracking.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './login/login.component';
import { UserManagementComponent } from './user-management/user-management.component';
import { VehicleRegistrationComponent } from './vehicle-registration/vehicle-registration.component';

export const routes: Routes = [
  { path: 'asset-reporting', component: AssetReportingComponent },
  { path: 'tracking', component: TrackingComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'user-management', component: UserManagementComponent },
  { path: 'vehicle-registration', component: VehicleRegistrationComponent },
  { path: 'asset-registration', component: AssetReportingComponent },
  { path: '', component: LoginComponent },
];
