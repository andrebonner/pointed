/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { JobCandidateHistoryService } from './job-candidate-history.service';

describe('Service: JobCandidateHistory', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [JobCandidateHistoryService]
    });
  });

  it('should ...', inject([JobCandidateHistoryService], (service: JobCandidateHistoryService) => {
    expect(service).toBeTruthy();
  }));
});
