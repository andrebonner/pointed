import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Skill } from '../models/skill';

@Injectable({
  providedIn: 'root',
})
export class SkillService {
  baseUrl: string = environment.api_url + '/api/skills';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getSkills(page: number = 1): Observable<any> {
    let url = this.baseUrl;
    let q = page > 0 ? '?page=' + page.toString() : '';
    return this.http.get<any>(url + q, this.httpOptions);
  }
  getSkill(id: number): Observable<Skill> {
    return this.http.get<Skill>(this.baseUrl + id, this.httpOptions);
  }
  createSkill(_skills: Skill): Observable<Skill> {
    return this.http.post<Skill>(this.baseUrl, _skills, this.httpOptions);
  }
  updateSkill(_skills: Skill, id: number): Observable<Skill> {
    return this.http.put<Skill>(
      this.baseUrl + '/' + id,
      _skills,
      this.httpOptions
    );
  }
}
