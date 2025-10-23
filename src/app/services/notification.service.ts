import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { User } from '../models/user.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class notificationService {
  constructor(private http: HttpClient) {}

  getAllNotifications(page: number): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/api/notifications?page=${page}`,
      {
        headers: { 'X-Skip-Loader': 'true' },
      }
    );
  }

  markAsRead(id: number): Observable<any> {
    return this.http.post(
      `${environment.apiUrl}/api/notifications/${id}/read`,
      null
    );
  }
}
