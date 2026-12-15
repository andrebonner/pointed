import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { CurrencyType } from '../models/currency-type';

@Injectable({
  providedIn: 'root',
})
export class CurrencyTypeService {
  baseUrl: string = environment.api_url + '/api/currency-types';

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getCurrencyTypes(page: number = 1): Observable<CurrencyType[]> {
    return this.http.get<CurrencyType[]>(this.baseUrl, this.httpOptions);
  }
  getCurrencyType(id: number): Observable<CurrencyType> {
    return this.http.get<CurrencyType>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
  createCurrencyType(_currencyType: CurrencyType): Observable<CurrencyType> {
    return this.http.post<CurrencyType>(
      this.baseUrl,
      _currencyType,
      this.httpOptions
    );
  }
  updateCurrencyType(
    _currencyType: CurrencyType,
    id: number
  ): Observable<CurrencyType> {
    return this.http.put<CurrencyType>(
      this.baseUrl + '/' + id,
      _currencyType,
      this.httpOptions
    );
  }
}
