/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpDirectDebitService } from './emp-direct-debit.service';

describe('Service: EmpDirectDebit', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpDirectDebitService]
    });
  });

  it('should ...', inject([EmpDirectDebitService], (service: EmpDirectDebitService) => {
    expect(service).toBeTruthy();
  }));
});
