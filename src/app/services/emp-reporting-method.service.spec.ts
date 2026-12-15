/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpReportingMethodService } from './emp-reporting-method.service';

describe('Service: EmpReportingMethod', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpReportingMethodService]
    });
  });

  it('should ...', inject([EmpReportingMethodService], (service: EmpReportingMethodService) => {
    expect(service).toBeTruthy();
  }));
});
