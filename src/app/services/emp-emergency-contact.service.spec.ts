/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpEmergencyContactService } from './emp-emergency-contact.service';

describe('Service: EmpEmergencyContact', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpEmergencyContactService]
    });
  });

  it('should ...', inject([EmpEmergencyContactService], (service: EmpEmergencyContactService) => {
    expect(service).toBeTruthy();
  }));
});
