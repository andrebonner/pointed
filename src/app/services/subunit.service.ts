import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Subunit } from '../models/subunit';

@Injectable({
  providedIn: 'root',
})
export class SubunitService {
  baseUrl: string = environment.api_url + '/api/subunits';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getSubunits(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }

  getSubunit(id: number): Observable<Subunit> {
    return this.http.get<Subunit>(this.baseUrl + '/' + id, this.httpOptions);
  }

  createSubunit(_subunit: Subunit): Observable<Subunit> {
    return this.http.post<Subunit>(this.baseUrl, _subunit, this.httpOptions);
  }

  updateSubunit(_subunit: Subunit, id: number): Observable<Subunit> {
    return this.http.put<Subunit>(
      this.baseUrl + '/' + id,
      _subunit,
      this.httpOptions
    );
  }
}
