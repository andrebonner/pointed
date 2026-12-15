/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpDependentService } from './emp-dependent.service';

describe('Service: EmpDependent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpDependentService]
    });
  });

  it('should ...', inject([EmpDependentService], (service: EmpDependentService) => {
    expect(service).toBeTruthy();
  }));
});
