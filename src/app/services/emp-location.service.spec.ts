/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpLocationService } from './emp-location.service';

describe('Service: EmpLocation', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpLocationService]
    });
  });

  it('should ...', inject([EmpLocationService], (service: EmpLocationService) => {
    expect(service).toBeTruthy();
  }));
});
