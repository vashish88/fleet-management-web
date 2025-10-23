import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Vehicle } from '../models/vehicle.model';

@Injectable({ providedIn: 'root' })
export class assetService {
  constructor(private http: HttpClient) {}

  createAsset(data: FormData): Observable<any> {
    return this.http.post(environment.apiUrl + '/api/assets', data);
  }

  updateAsset(data: FormData, id: string): Observable<any> {
    return this.http.post(environment.apiUrl + '/api/assets/' + id, data);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(environment.apiUrl + '/api/assets/' + id);
  }

  getAllAssets(
    page: string | number,
    size: string | number,
    searchTerm: string = ''
  ): Observable<any> {
    let url = `${environment.apiUrl}/api/assets?page-size=${size}&page=${page}`;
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
      environment.apiUrl + `/api/assets/${id}/download-pdf-istimara`,
      { headers, responseType: 'blob' }
    );
  }

  downloadPdfinsurance(id: any): Observable<Blob> {
    const headers = new HttpHeaders({
      accept: 'application/pdf',
    });
    return this.http.get(
      environment.apiUrl + `/api/assets/${id}/download-pdf-insurance`,
      { headers, responseType: 'blob' }
    );
  }

  downloadPdfcard(id: any): Observable<Blob> {
    const headers = new HttpHeaders({
      accept: 'application/pdf',
    });
    return this.http.get(
      environment.apiUrl + `/api/assets/${id}/download-pdf-operating-cards`,
      { headers, responseType: 'blob' }
    );
  }

  downloadPdfmpvi(id: any): Observable<Blob> {
    const headers = new HttpHeaders({
      accept: 'application/pdf',
    });
    return this.http.get(
      environment.apiUrl + `/api/assets/${id}/download-pdf-mpvi`,
      { headers, responseType: 'blob' }
    );
  }
}
