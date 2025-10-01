import { Component } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';

@Component({
  selector: 'app-asset-tracking',
  imports: [NavBarComponent, NavBarMainComponent],
  templateUrl: './asset-tracking.component.html',
  styleUrl: './asset-tracking.component.css',
})
export class AssetTrackingComponent {}
