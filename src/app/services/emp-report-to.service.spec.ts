/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpReportToService } from './emp-report-to.service';

describe('Service: EmpReportTo', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpReportToService]
    });
  });

  it('should ...', inject([EmpReportToService], (service: EmpReportToService) => {
    expect(service).toBeTruthy();
  }));
});
