/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmployeeStatusService } from './employee-status.service';

describe('Service: EmployeeStatus', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmployeeStatusService]
    });
  });

  it('should ...', inject([EmployeeStatusService], (service: EmployeeStatusService) => {
    expect(service).toBeTruthy();
  }));
});
