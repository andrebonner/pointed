import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Province } from '../models/province';

@Injectable({
  providedIn: 'root',
})
export class ProvinceService {
  baseUrl: string = environment.api_url + '/api/provinces';

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getProvinces(page: number = 1): Observable<Province[]> {
    return this.http.get<Province[]>(this.baseUrl, this.httpOptions);
  }
  getProvince(id: number): Observable<Province> {
    return this.http.get<Province>(this.baseUrl + id, this.httpOptions);
  }
}
