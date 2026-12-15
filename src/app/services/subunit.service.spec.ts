/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { SubunitService } from './subunit.service';

describe('Service: Subunit', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SubunitService]
    });
  });

  it('should ...', inject([SubunitService], (service: SubunitService) => {
    expect(service).toBeTruthy();
  }));
});
