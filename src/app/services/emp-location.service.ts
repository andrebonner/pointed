import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpLocation } from '../models/emp-location';

@Injectable({
  providedIn: 'root',
})
export class EmpLocationService {
  baseUrl: string = environment.api_url + '/api/employees/locations';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getEmpLocations(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }

  getEmpLocation(id: number): Observable<EmpLocation> {
    return this.http.get<EmpLocation>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createEmpLocation(_leave: EmpLocation): Observable<EmpLocation> {
    return this.http.post<EmpLocation>(this.baseUrl, _leave, this.httpOptions);
  }

  updateEmpLocation(_leave: EmpLocation, id: number): Observable<EmpLocation> {
    return this.http.put<EmpLocation>(
      this.baseUrl + '/' + id,
      _leave,
      this.httpOptions
    );
  }
}
