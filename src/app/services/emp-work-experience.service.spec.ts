/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpWorkExperienceService } from './emp-work-experience.service';

describe('Service: EmpWorkExperience', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpWorkExperienceService]
    });
  });

  it('should ...', inject([EmpWorkExperienceService], (service: EmpWorkExperienceService) => {
    expect(service).toBeTruthy();
  }));
});
