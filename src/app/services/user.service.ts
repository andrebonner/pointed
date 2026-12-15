import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { User } from '../models/user';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  baseUrl: string = environment.api_url + '/api/users';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient, private authService: AuthService) {}

  getUsers(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }
  getUser(id: number): Observable<User> {
    return this.http.get<User>(this.baseUrl + '/' + id, this.httpOptions);
  }

  createUser(_User: User): Observable<User> {
    let token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.post<User>(this.baseUrl, _User, this.httpOptions);
  }

  updateUser(_User: User, id: number): Observable<User> {
    return this.http.put<User>(
      this.baseUrl + '/' + id,
      _User,
      this.httpOptions
    );
  }
}
