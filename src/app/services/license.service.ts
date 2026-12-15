import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { License } from '../models/license';

@Injectable({
  providedIn: 'root',
})
export class LicenseService {
  baseUrl: string = environment.api_url + '/api/licenses';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getLicenses(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }

  getLicense(id: number): Observable<License> {
    return this.http.get<License>(this.baseUrl + '/' + id, this.httpOptions);
  }

  createLicense(_leave: License): Observable<License> {
    return this.http.post<License>(this.baseUrl, _leave, this.httpOptions);
  }

  updateLicense(_leave: License, id: number): Observable<License> {
    return this.http.put<License>(
      this.baseUrl + '/' + id,
      _leave,
      this.httpOptions
    );
  }
}
