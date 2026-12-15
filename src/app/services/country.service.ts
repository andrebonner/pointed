import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Country } from '../models/country';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  baseUrl: string = environment.api_url+'/api/country';

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getCountries(page: number = 1): Observable<Country[]> {
    return this.http.get<Country[]>(this.baseUrl, this.httpOptions);
  }
  getCountry(id: number): Observable<Country> {
    return this.http.get<Country>(this.baseUrl + id, this.httpOptions);
  }
}
