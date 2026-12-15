import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Nationality } from '../models/nationality';

@Injectable({
  providedIn: 'root',
})
export class NationalityService {
  baseUrl: string = environment.api_url + '/api/nationality';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getNationalities(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }
  getNationality(id: number): Observable<Nationality> {
    return this.http.get<Nationality>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
  createNationality(_nationality: Nationality): Observable<Nationality> {
    return this.http.post<Nationality>(
      this.baseUrl,
      _nationality,
      this.httpOptions
    );
  }
  updateNationality(
    _nationality: Nationality,
    id: number
  ): Observable<Nationality> {
    return this.http.put<Nationality>(
      this.baseUrl + '/' + id,
      _nationality,
      this.httpOptions
    );
  }
}
