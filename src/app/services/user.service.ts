import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { User } from '../models/user.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class userService {
  constructor(private http: HttpClient) {}

  createUser(userData: User): Observable<any> {
    return this.http.post(environment.apiUrl + '/api/users', userData);
  }

  updateUser(userData: User, id: number): Observable<any> {
    return this.http.put(environment.apiUrl + '/api/users/' + id, userData);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(environment.apiUrl + '/api/users/' + id);
  }

  getAllUsers(
    page: string | number,
    size: string | number,
    search?: string
  ): Observable<any> {
    let url = `${environment.apiUrl}/api/users?page-size=${size}&page=${page}`;
    if (search) {
      url += `&search=${encodeURIComponent(search)}`;
    }
    return this.http.get(url);
  }

  getCurrentUserRoles(): Observable<any> {
    return this.http.get(
      environment.apiUrl + '/api/users/me/roles-permissions'
    );
  }

  getCurrentUser(): Observable<any> {
    return this.http.get(environment.apiUrl + '/api/users/me');
  }

  changePassword(userData: any): Observable<any> {
    return this.http.post(
      environment.apiUrl + '/api/users/me/change-password',
      userData
    );
  }
}
