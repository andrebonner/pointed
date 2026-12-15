/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpUsTaxService } from './emp-us-tax.service';

describe('Service: EmpUsTax', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpUsTaxService]
    });
  });

  it('should ...', inject([EmpUsTaxService], (service: EmpUsTaxService) => {
    expect(service).toBeTruthy();
  }));
});
