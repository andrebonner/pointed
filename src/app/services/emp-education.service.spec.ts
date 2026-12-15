/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpEducationService } from './emp-education.service';

describe('Service: EmpEducation', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpEducationService]
    });
  });

  it('should ...', inject([EmpEducationService], (service: EmpEducationService) => {
    expect(service).toBeTruthy();
  }));
});
