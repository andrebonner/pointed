import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { JobSpecAttachment } from '../models/job-spec-attachment';

@Injectable({
  providedIn: 'root',
})
export class JobSpecAttachmentService {
  baseUrl: string = environment.api_url + '/api/job/specification/attachments';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }),
  };

  constructor(private http: HttpClient) {}

  getJobSpecAttachments(): Observable<JobSpecAttachment[]> {
    return this.http.get<JobSpecAttachment[]>(this.baseUrl, this.httpOptions);
  }

  getJobSpecAttachment(_id: number): Observable<JobSpecAttachment> {
    return this.http.get<JobSpecAttachment>(
      this.baseUrl + '/' + _id,
      this.httpOptions
    );
  }

  createJobSpecAttachment(_attachment: any): Observable<JobSpecAttachment> {
    return this.http.post<JobSpecAttachment>(this.baseUrl, _attachment);
  }

  updateJobSpecAttachment(
    _attachment: any,
    _id: number
  ): Observable<JobSpecAttachment> {
    return this.http.put<JobSpecAttachment>(
      this.baseUrl + '/' + _id,
      _attachment
    );
  }

  deleteJobSpecAttachment(_id: number): Observable<any> {
    return this.http.delete<any>(this.baseUrl + '/' + _id, this.httpOptions);
  }
}
