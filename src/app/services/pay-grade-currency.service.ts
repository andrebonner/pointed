import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PayGradeCurrency } from '../models/pay-grade-currency';

@Injectable({
  providedIn: 'root',
})
export class PayGradeCurrencyService {
  baseUrl: string = environment.api_url + '/api/pay-currencies';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getPayGradeCurrencies(page: number): Observable<PayGradeCurrency[]> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<PayGradeCurrency[]>(url + q, this.httpOptions);
  }
  getPayGradeCurrency(id: string): Observable<PayGradeCurrency> {
    return this.http.get<PayGradeCurrency>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
  createPayGradeCurrency(
    _payGradeCurrency: PayGradeCurrency
  ): Observable<PayGradeCurrency> {
    return this.http.post<PayGradeCurrency>(
      this.baseUrl,
      _payGradeCurrency,
      this.httpOptions
    );
  }
  updatePayGradeCurrency(
    _payGradeCurrency: PayGradeCurrency,
    id: string
  ): Observable<PayGradeCurrency> {
    return this.http.put<PayGradeCurrency>(
      this.baseUrl + '/' + id,
      _payGradeCurrency,
      this.httpOptions
    );
  }
}
