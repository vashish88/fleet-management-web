import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { User } from '../models/user.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class siteService {
  constructor(private http: HttpClient) {}

  createSite(data: any): Observable<any> {
    return this.http.post(environment.apiUrl + '/api/contracts', data);
  }

  updateSite(data: any, id: number): Observable<any> {
    return this.http.put(environment.apiUrl + '/api/contracts/' + id, data);
  }

  getAllSites(
    page: number = 1,
    size: number = 10,
    sortBy: string = 'name',
    sortOrder: 'asc' | 'desc' = 'asc'
  ): Observable<any> {
    const url = `${environment.apiUrl}/api/contracts?page-size=${size}&page=${page}&sort_by=${sortBy}&sort_order=${sortOrder}`;
    return this.http.get(url);
  }

  delete(id: any): Observable<any> {
    return this.http.delete(environment.apiUrl + '/api/contracts/' + id);
  }
}
