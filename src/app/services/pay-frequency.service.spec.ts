/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { PayFrequencyService } from './pay-frequency.service';

describe('Service: PayFrequency', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PayFrequencyService]
    });
  });

  it('should ...', inject([PayFrequencyService], (service: PayFrequencyService) => {
    expect(service).toBeTruthy();
  }));
});
