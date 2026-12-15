import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PayGrade } from '../models/pay-grade';

@Injectable({
  providedIn: 'root',
})
export class PayGradeService {
  baseUrl: string = environment.api_url + '/api/pay-grades';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getPayGrades(page): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }
  getPayGrade(id: number): Observable<PayGrade> {
    return this.http.get<PayGrade>(this.baseUrl + '/' + id, this.httpOptions);
  }
  createPayGrade(_payGrade: PayGrade): Observable<PayGrade> {
    return this.http.post<PayGrade>(this.baseUrl, _payGrade, this.httpOptions);
  }
  updatePayGrade(_payGrade: PayGrade, id: number): Observable<PayGrade> {
    return this.http.put<PayGrade>(
      this.baseUrl + '/' + id,
      _payGrade,
      this.httpOptions
    );
  }
}
