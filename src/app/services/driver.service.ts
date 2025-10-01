import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DriverService {
  constructor(private http: HttpClient) {}

  getAllAttendances(params: {
    search?: string;
    page?: number;
    pageSize?: number;
    from_date?: string;
    to_date?: string;
  }): Observable<any> {
    let httpParams = new HttpParams();

    if (params.search) {
      httpParams = httpParams.set('search', params.search);
    }

    if (params.page) {
      httpParams = httpParams.set('page', params.page.toString());
    }

    if (params.pageSize) {
      httpParams = httpParams.set('page-size', params.pageSize.toString());
    }

    if (params.from_date) {
      httpParams = httpParams.set('from_date', params.from_date);
    }

    if (params.to_date) {
      httpParams = httpParams.set('to_date', params.to_date);
    }

    return this.http.get(`${environment.apiUrl}/api/driver-attendances`, {
      params: httpParams,
    });
  }

  downloadExcel(): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/api/driver-attendances/export`,
      { responseType: 'blob' }
    );
  }
}
