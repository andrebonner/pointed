import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EmpPicture } from '../models/emp-picture';

@Injectable({
  providedIn: 'root',
})
export class EmpPictureService {
  baseUrl: string = environment.api_url + '/api/employees/picture';

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getEmpPicture(id: number): Observable<EmpPicture> {
    return this.http.get<EmpPicture>(this.baseUrl + '/' + id, this.httpOptions);
  }

  saveEmpPicture(_emp_picture: any): Observable<EmpPicture> {
    return this.http.post<EmpPicture>(this.baseUrl, _emp_picture);
  }
}
