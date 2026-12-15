import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { environment } from 'src/environments/environment';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isLoggedIn = of(false);
  // store the URL so we can redirect after logging in
  redirectUrl: string;

  baseUrl: string = environment.api_url + '/api/auth';

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  setUser(user: any): any {
    window.sessionStorage.setItem('user', user);
    return user;
  }
  getUser(): any {
    let user = JSON.parse(window.sessionStorage.getItem('user'));
    return user;
  }
  getToken(): any {
    let token = window.localStorage.getItem('token');
    return token;
  }
  checkLogin(): Observable<any> {
    let token = this.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.get<any>(this.baseUrl, this.httpOptions);
  }
  login(cred: any): Observable<any> {
    return this.http.post<any>(this.baseUrl + '/login', cred, this.httpOptions);
  }

  logout() {
    window.sessionStorage.removeItem('user');
    window.localStorage.removeItem('token');
    return;
  }
}
