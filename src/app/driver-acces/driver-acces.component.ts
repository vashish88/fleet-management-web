import { Component } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';

@Component({
  selector: 'app-driver-acces',
  imports: [NavBarComponent, NavBarMainComponent],
  templateUrl: './driver-acces.component.html',
  styleUrl: './driver-acces.component.css',
})
export class DriverAccesComponent {}
