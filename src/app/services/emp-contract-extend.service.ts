import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpContractExtend } from '../models/emp-contract-extend';

@Injectable({
  providedIn: 'root',
})
export class EmpContractExtendService {
  baseUrl: string = environment.api_url + '/api/employees/contract-extends';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getEmpContractExtends(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }

  getEmpContractExtend(id: number): Observable<EmpContractExtend> {
    return this.http.get<EmpContractExtend>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }

  createEmpContractExtend(
    _leave: EmpContractExtend
  ): Observable<EmpContractExtend> {
    return this.http.post<EmpContractExtend>(
      this.baseUrl,
      _leave,
      this.httpOptions
    );
  }

  updateEmpContractExtend(
    _leave: EmpContractExtend,
    id: number
  ): Observable<EmpContractExtend> {
    return this.http.put<EmpContractExtend>(
      this.baseUrl + '/' + id,
      _leave,
      this.httpOptions
    );
  }

  deleteEmpContractExtend(id: number): Observable<EmpContractExtend> {
    return this.http.delete<EmpContractExtend>(
      this.baseUrl + '/' + id,
      this.httpOptions
    );
  }
}
