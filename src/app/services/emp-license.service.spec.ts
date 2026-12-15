/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpLicenseService } from './emp-license.service';

describe('Service: EmpLicense', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpLicenseService]
    });
  });

  it('should ...', inject([EmpLicenseService], (service: EmpLicenseService) => {
    expect(service).toBeTruthy();
  }));
});
