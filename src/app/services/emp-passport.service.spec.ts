/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpPassportService } from './emp-passport.service';

describe('Service: EmpPassport', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpPassportService]
    });
  });

  it('should ...', inject([EmpPassportService], (service: EmpPassportService) => {
    expect(service).toBeTruthy();
  }));
});
