import { BehaviorSubject, Observable, shareReplay, tap } from 'rxjs';
import { Vehicle } from '../models/vehicle.model';
import { Asset } from '../models/asset.model';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { vehicleService } from './vehicle.service';
import { siteService } from './site.service';
import { assetService } from './assets.service';

@Injectable({
  providedIn: 'root',
})
export class DataStoreService {
  private vehiclesSubject = new BehaviorSubject<any[] | null>(null);
  private assetSubject = new BehaviorSubject<any[] | null>(null);
  private contractsSubject = new BehaviorSubject<any[] | null>(null);

  vehicles$ = this.vehiclesSubject.asObservable();
  assets$ = this.assetSubject.asObservable();
  contracts$ = this.contractsSubject.asObservable();

  constructor(
    private vehicleService: vehicleService,
    private siteService: siteService,
    private assetService: assetService
  ) {}

  getVehicles(forceRefresh = false): Observable<any[]> {
    if (!forceRefresh && this.vehiclesSubject.value) {
      // Return cached data as Observable
      return this.vehicles$ as Observable<any[]>;
    }

    return this.vehicleService.getAllVehicles(1, 1000).pipe(
      tap((data) => this.vehiclesSubject.next(data)),
      shareReplay(1)
    );
  }

  getContracts(forceRefresh = false): Observable<any[]> {
    if (!forceRefresh && this.contractsSubject.value) {
      return this.contracts$ as Observable<any[]>;
    }
    return this.siteService.getAllSites(1, 1000).pipe(
      tap((data) => this.contractsSubject.next(data)),
      shareReplay(1)
    );
  }

  getAssets(forceRefresh = false): Observable<Asset[]> {
    if (!forceRefresh && this.assetSubject.value) {
      return this.assets$ as Observable<Asset[]>;
    }
    return this.assetService.getAllAssets(1, 1000).pipe(
      tap((data) => this.assetSubject.next(data)),
      shareReplay(1)
    );
  }
}
