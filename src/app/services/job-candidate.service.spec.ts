/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { JobCandidateService } from './job-candidate.service';

describe('Service: JobCandidate', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [JobCandidateService]
    });
  });

  it('should ...', inject([JobCandidateService], (service: JobCandidateService) => {
    expect(service).toBeTruthy();
  }));
});
