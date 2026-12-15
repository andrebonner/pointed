/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { JobVacancyService } from './job-vacancy.service';

describe('Service: JobVacancy', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [JobVacancyService]
    });
  });

  it('should ...', inject([JobVacancyService], (service: JobVacancyService) => {
    expect(service).toBeTruthy();
  }));
});
