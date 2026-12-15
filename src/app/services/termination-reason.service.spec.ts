/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { TerminationReasonService } from './termination-reason.service';

describe('Service: TerminationReason', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TerminationReasonService]
    });
  });

  it('should ...', inject([TerminationReasonService], (service: TerminationReasonService) => {
    expect(service).toBeTruthy();
  }));
});
