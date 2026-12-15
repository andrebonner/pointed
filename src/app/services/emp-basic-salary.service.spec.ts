/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpBasicSalaryService } from './emp-basic-salary.service';

describe('Service: EmpBasicSalary', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpBasicSalaryService]
    });
  });

  it('should ...', inject([EmpBasicSalaryService], (service: EmpBasicSalaryService) => {
    expect(service).toBeTruthy();
  }));
});
