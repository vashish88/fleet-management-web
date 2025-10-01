import { Component } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';

@Component({
  selector: 'app-vehicle-tracking-log',
  imports: [NavBarComponent, NavBarMainComponent],
  templateUrl: './vehicle-tracking-log.component.html',
  styleUrl: './vehicle-tracking-log.component.css',
})
export class VehicleTrackingLogComponent {}
