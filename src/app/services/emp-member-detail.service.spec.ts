/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpMemberDetailService } from './emp-member-detail.service';

describe('Service: EmpMemberDetail', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpMemberDetailService]
    });
  });

  it('should ...', inject([EmpMemberDetailService], (service: EmpMemberDetailService) => {
    expect(service).toBeTruthy();
  }));
});
