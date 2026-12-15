/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { CurrencyTypeService } from './currency-type.service';

describe('Service: CurrencyType', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CurrencyTypeService]
    });
  });

  it('should ...', inject([CurrencyTypeService], (service: CurrencyTypeService) => {
    expect(service).toBeTruthy();
  }));
});
