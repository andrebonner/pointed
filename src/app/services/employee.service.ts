import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  baseUrl: string = environment.api_url + '/api/employees';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };
  public employee: Observable<Employee>;

  constructor(private http: HttpClient) {}

  getCurEmployee(): Observable<Employee> {
    return this.employee;
  }
  setCurEmployee(current_employee: Employee) {
    this.employee = of(current_employee);
  }
  getEmployees(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';

    return this.http.get<any[]>(url + q, this.httpOptions);
  }
  getEmployee(id: number): Observable<Employee> {
    return this.http.get<Employee>(this.baseUrl + '/' + id, this.httpOptions);
  }

  createEmployee(_employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(this.baseUrl, _employee, this.httpOptions);
  }

  updateEmployee(_employee: Employee, id: number): Observable<Employee> {
    return this.http.put<Employee>(
      this.baseUrl + '/' + id,
      _employee,
      this.httpOptions
    );
  }

  searchEmployees(_search: any, page: number = 1): Observable<any> {
    let url = this.baseUrl + '/search';
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.post<Employee[]>(url + q, _search, this.httpOptions);
  }
}
