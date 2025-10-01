import { Component } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';

@Component({
  selector: 'app-asset-tracking-log',
  imports: [NavBarComponent, NavBarMainComponent],
  templateUrl: './asset-tracking-log.component.html',
  styleUrl: './asset-tracking-log.component.css',
})
export class AssetTrackingLogComponent {}
