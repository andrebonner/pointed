import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class ForgotPasswordService {
  baseUrl: string = environment.api_url + '/api/password';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  sendEmail(cred: any): Observable<any> {
    return this.http.post<any>(this.baseUrl + '/email', cred, this.httpOptions);
  }

  getUser(token, email): Observable<User> {
    return this.http.get<User>(
      this.baseUrl + '/reset/' + token + '/' + email,
      this.httpOptions
    );
  }

  resetPassword(cred: any): Observable<any> {
    return this.http.post<any>(this.baseUrl + '/reset', cred, this.httpOptions);
  }
}
