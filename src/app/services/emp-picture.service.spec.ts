/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpPictureService } from './emp-picture.service';

describe('Service: EmpPicture', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpPictureService]
    });
  });

  it('should ...', inject([EmpPictureService], (service: EmpPictureService) => {
    expect(service).toBeTruthy();
  }));
});
