/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { GenInfoService } from './gen-info.service';

describe('Service: GenInfo', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [GenInfoService]
    });
  });

  it('should ...', inject([GenInfoService], (service: GenInfoService) => {
    expect(service).toBeTruthy();
  }));
});
