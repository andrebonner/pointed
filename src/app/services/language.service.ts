import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Language } from '../models/language';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  baseUrl: string = environment.api_url + '/api/languages';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getLanguages(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }

  getLanguage(id: number): Observable<Language> {
    return this.http.get<Language>(this.baseUrl + '/' + id, this.httpOptions);
  }

  createLanguage(_leave: Language): Observable<Language> {
    return this.http.post<Language>(this.baseUrl, _leave, this.httpOptions);
  }

  updateLanguage(_leave: Language, id: number): Observable<Language> {
    return this.http.put<Language>(
      this.baseUrl + '/' + id,
      _leave,
      this.httpOptions
    );
  }
}
