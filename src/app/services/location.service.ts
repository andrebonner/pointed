import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Location } from '../models/location';

@Injectable({
  providedIn: 'root',
})
export class LocationService {
  baseUrl: string = environment.api_url + '/api/locations';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getLocations(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }

  getLocation(id: number): Observable<Location> {
    return this.http.get<Location>(this.baseUrl + '/' + id, this.httpOptions);
  }

  createLocation(_location: Location): Observable<Location> {
    return this.http.post<Location>(this.baseUrl, _location, this.httpOptions);
  }

  updateLocation(_location: Location, id: number): Observable<Location> {
    return this.http.put<Location>(
      this.baseUrl + '/' + id,
      _location,
      this.httpOptions
    );
  }
}
