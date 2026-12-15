/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { TerminationService } from './emp-termination.service';

describe('Service: Termination', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TerminationService],
    });
  });

  it('should ...', inject(
    [TerminationService],
    (service: TerminationService) => {
      expect(service).toBeTruthy();
    }
  ));
});
