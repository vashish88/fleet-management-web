import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { User } from '../models/user.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class permissionService {
  constructor(private http: HttpClient) {}

  getAllPermissions(): Observable<any> {
    return this.http.get(environment.apiUrl + '/api/permissions?page-size=100');
  }
}
