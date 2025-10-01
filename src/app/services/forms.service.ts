import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Vehicle } from '../models/vehicle.model';

@Injectable({ providedIn: 'root' })
export class FormService {
  constructor(private http: HttpClient) {}

  createFile(data: any): Observable<any> {
    return this.http.post(environment.apiUrl + '/api/user-files', data);
  }

  getAllForms(): Observable<any> {
    return this.http.get(environment.apiUrl + '/api/user-files');
  }

  getFile(id: number): Observable<any> {
    return this.http.get(environment.apiUrl + '/api/user-files/' + id);
  }

  downloadFile(id: number): Observable<any> {
    return this.http.get(
      environment.apiUrl + '/api/user-files/' + id + '/download',
      {
        responseType: 'blob',
      }
    );
  }

  deleteFile(id: number): Observable<any> {
    return this.http.delete(environment.apiUrl + '/api/user-files/' + id);
  }
}
