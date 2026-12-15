import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { JobCandidateAttachment } from '../models/job-candidate-attachment';

@Injectable({
  providedIn: 'root',
})
export class JobCandidateAttachmentService {
  baseUrl: string = environment.api_url + '/api/job/candidate/attachments';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getCandidateAttachments(): Observable<JobCandidateAttachment[]> {
    return this.http.get<JobCandidateAttachment[]>(
      this.baseUrl,
      this.httpOptions
    );
  }

  getCandidateAttachment(_id: number): Observable<JobCandidateAttachment> {
    return this.http.get<JobCandidateAttachment>(
      this.baseUrl + '/' + _id,
      this.httpOptions
    );
  }

  createCandidateAttachment(
    _attachment: any
  ): Observable<JobCandidateAttachment> {
    return this.http.post<JobCandidateAttachment>(this.baseUrl, _attachment);
  }

  updateCandidateAttachment(
    _attachment: any,
    _id: number
  ): Observable<JobCandidateAttachment> {
    return this.http.put<JobCandidateAttachment>(
      this.baseUrl + '/' + _id,
      _attachment
    );
  }

  deleteCandidateAttachment(_id: number): Observable<any> {
    return this.http.delete<any>(this.baseUrl + '/' + _id, this.httpOptions);
  }
}
