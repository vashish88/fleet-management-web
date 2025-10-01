import { HttpClient } from '@angular/common/http';
import { login } from '../models/login.model';
import { Observable, tap } from 'rxjs';
import { loginResponse } from '../models/loginResponse.model';
import { environment } from '../../environments/environment.development';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  setAuthToken(token: string) {
    sessionStorage.setItem('token', token);
  }

  getAuthToken(): any {
    return sessionStorage.getItem('token');
  }

  login(data: login): Observable<loginResponse> {
    console.log(data);
    return this.http
      .post<loginResponse>(environment.apiUrl + '/api/login', data)
      .pipe(
        tap((response) => {
          if (response && response.token) {
            sessionStorage.setItem('authToken', response.token);
          }
        })
      );
  }

  logout(): void {
    sessionStorage.removeItem('authToken');
  }
}
