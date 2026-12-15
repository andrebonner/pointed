import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PayFrequency } from '../models/pay-frequency';

@Injectable({
  providedIn: 'root',
})
export class PayFrequencyService {
  baseUrl: string = environment.api_url + '/api/pay-frequencies';

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getPayFrequencies(page: number = 1): Observable<PayFrequency[]> {
    return this.http.get<PayFrequency[]>(this.baseUrl, this.httpOptions);
  }
  getPayFrequency(id: number): Observable<PayFrequency> {
    return this.http.get<PayFrequency>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
  createPayFrequency(_currencyType: PayFrequency): Observable<PayFrequency> {
    return this.http.post<PayFrequency>(
      this.baseUrl,
      _currencyType,
      this.httpOptions
    );
  }
  updatePayFrequency(
    _currencyType: PayFrequency,
    id: number
  ): Observable<PayFrequency> {
    return this.http.put<PayFrequency>(
      this.baseUrl + '/' + id,
      _currencyType,
      this.httpOptions
    );
  }
}
