/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { PayGradeCurrencyService } from './pay-grade-currency.service';

describe('Service: PayGradeCurrency', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PayGradeCurrencyService]
    });
  });

  it('should ...', inject([PayGradeCurrencyService], (service: PayGradeCurrencyService) => {
    expect(service).toBeTruthy();
  }));
});
