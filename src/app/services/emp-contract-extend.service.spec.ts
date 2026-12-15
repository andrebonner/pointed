/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpContractExtendService } from './emp-contract-extend.service';

describe('Service: EmpContractExtend', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpContractExtendService]
    });
  });

  it('should ...', inject([EmpContractExtendService], (service: EmpContractExtendService) => {
    expect(service).toBeTruthy();
  }));
});
