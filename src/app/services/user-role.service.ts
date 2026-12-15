import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { UserRole } from '../models/user-role';

@Injectable({
  providedIn: 'root',
})
export class UserRoleService {
  baseUrl: string = environment.api_url + '/api/user-role';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getUserRoles(page: number = 1): Observable<UserRole[]> {
    return this.http.get<UserRole[]>(this.baseUrl, this.httpOptions);
  }
  getUserRole(id: number): Observable<UserRole> {
    return this.http.get<UserRole>(this.baseUrl + '/' + id, this.httpOptions);
  }
}
