import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Vehicle } from '../models/vehicle.model';

@Injectable({ providedIn: 'root' })
export class vehicleService {
  constructor(private http: HttpClient) {}

  createVehicle(data: FormData): Observable<any> {
    return this.http.post(environment.apiUrl + '/api/vehicles', data);
  }

  updateVehicle(data: FormData, id: any): Observable<any> {
    return this.http.post(environment.apiUrl + '/api/vehicles/' + id, data);
  }

  delete(id: any): Observable<any> {
    return this.http.delete(environment.apiUrl + '/api/vehicles/' + id);
  }

  getAllVehicles(
    page: number | undefined,
    size: number | undefined,
    searchTerm: string = ''
  ): Observable<any> {
    let url = `${environment.apiUrl}/api/vehicles?page-size=${size}&page=${page}`;
    if (searchTerm && searchTerm.trim() !== '') {
      url += `&search=${encodeURIComponent(searchTerm.trim())}`;
    }
    return this.http.get(url);
  }

  downloadPdfistimara(id: any): Observable<Blob> {
    const headers = new HttpHeaders({
      accept: 'application/pdf',
    });
    return this.http.get(
      environment.apiUrl + `/api/vehicles/${id}/download-pdf-istimara`,
      { headers, responseType: 'blob' }
    );
  }

  downloadPdfinsurance(id: any): Observable<Blob> {
    const headers = new HttpHeaders({
      accept: 'application/pdf',
    });
    return this.http.get(
      environment.apiUrl + `/api/vehicles/${id}/download-pdf-insurance`,
      { headers, responseType: 'blob' }
    );
  }

  downloadPdfcard(id: any): Observable<Blob> {
    const headers = new HttpHeaders({
      accept: 'application/pdf',
    });
    return this.http.get(
      environment.apiUrl + `/api/vehicles/${id}/download-pdf-operating-cards`,
      { headers, responseType: 'blob' }
    );
  }

  downloadPdfmpvi(id: any): Observable<Blob> {
    const headers = new HttpHeaders({
      accept: 'application/pdf',
    });
    return this.http.get(
      environment.apiUrl + `/api/vehicles/${id}/download-pdf-mpvi`,
      { headers, responseType: 'blob' }
    );
  }
}
