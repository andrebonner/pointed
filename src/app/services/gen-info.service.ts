import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { GenInfo } from '../models/gen-info';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class GenInfoService {
  baseUrl: string = environment.api_url + '/api/gen-info';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getGenInfo(): Observable<GenInfo> {
    return this.http.get<GenInfo>(this.baseUrl + '/1', this.httpOptions);
  }

  saveGenInfo(_gen_info: GenInfo): Observable<GenInfo> {
    return this.http.put<GenInfo>(
      this.baseUrl + '/1',
      _gen_info,
      this.httpOptions
    );
  }
}
