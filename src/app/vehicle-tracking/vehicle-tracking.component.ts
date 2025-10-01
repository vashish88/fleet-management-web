import { Component, OnInit } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { NavBarMainComponent } from '../nav-bar-main/nav-bar-main.component';
import { Loader } from '@googlemaps/js-api-loader';

declare var google: any;

@Component({
  selector: 'app-vehicle-tracking',
  imports: [NavBarComponent, NavBarMainComponent],
  templateUrl: './vehicle-tracking.component.html',
  styleUrl: './vehicle-tracking.component.css',
})
export class VehicleTrackingComponent implements OnInit {
  ngOnInit(): void {
    let map: google.maps.Map;
    async function initMap(): Promise<void> {
      const { Map } = (await google.maps.importLibrary(
        'maps'
      )) as google.maps.MapsLibrary;
      map = new Map(document.getElementById('map') as HTMLElement, {
        center: { lat: -34.397, lng: 150.644 },
        zoom: 8,
      });
    }

    initMap();
  }
}
