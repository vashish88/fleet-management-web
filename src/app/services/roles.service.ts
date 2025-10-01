import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { User } from '../models/user.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class roleService {
  constructor(private http: HttpClient) {}

  createRole(data: any): Observable<any> {
    return this.http.post(environment.apiUrl + '/api/roles', data);
  }

  updateRole(data: any, id: number): Observable<any> {
    return this.http.put(environment.apiUrl + '/api/roles/' + id, data);
  }

  getAllRoles(
    page: number | undefined,
    size: number | undefined
  ): Observable<any> {
    return this.http.get(
      environment.apiUrl + '/api/roles?page-size=' + size + '&page=' + page
    );
  }

  delete(id: any): Observable<any> {
    return this.http.delete(environment.apiUrl + '/api/roles/' + id);
  }
}
