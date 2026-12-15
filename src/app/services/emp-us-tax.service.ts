import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpUsTax } from '../models/emp-us-tax';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class EmpUsTaxService {
  baseUrl: string = environment.api_url + '/api/employees/us-taxes';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };
  public employee: Observable<EmpUsTax>;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getEmpUsTaxs(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getEmpUsTax(id: number): Observable<EmpUsTax> {
    return this.http.get<EmpUsTax>(this.baseUrl + '/' + id, this.httpOptions);
  }

  createEmpUsTax(_employee: EmpUsTax): Observable<EmpUsTax> {
    return this.http.post<EmpUsTax>(this.baseUrl, _employee, this.httpOptions);
  }

  updateEmpUsTax(_employee: EmpUsTax, id: number): Observable<EmpUsTax> {
    return this.http.put<EmpUsTax>(
      this.baseUrl + '/' + id,
      _employee,
      this.httpOptions
    );
  }

  deleteEmpUsTax(id: number): Observable<EmpUsTax> {
    const token = this.authService.getToken();
    this.httpOptions.headers = this.httpOptions.headers.append(
      'Authorization',
      'Bearer ' + token
    );
    return this.http.delete<EmpUsTax>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
}
