import { Component } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-vehicle-registration',
  imports: [NavBarComponent, NavBarMainComponent, ReactiveFormsModule],
  templateUrl: './vehicle-registration.component.html',
  styleUrl: './vehicle-registration.component.css',
})
export class VehicleRegistrationComponent {
  vehicleForm = new FormGroup({
    vehicleNumber: new FormControl(''),
    vehicleBrand: new FormControl(''),
    vehicleType: new FormControl(''),
    vehicleTollRating: new FormControl(''),
  });
}
