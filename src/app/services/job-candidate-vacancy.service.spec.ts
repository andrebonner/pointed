/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { JobCandidateVacancyService } from './job-candidate-vacancy.service';

describe('Service: JobCandidateVacancy', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [JobCandidateVacancyService]
    });
  });

  it('should ...', inject([JobCandidateVacancyService], (service: JobCandidateVacancyService) => {
    expect(service).toBeTruthy();
  }));
});
