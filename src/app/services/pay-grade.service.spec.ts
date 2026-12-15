/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { PayGradeService } from './pay-grade.service';

describe('Service: PayGrade', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PayGradeService]
    });
  });

  it('should ...', inject([PayGradeService], (service: PayGradeService) => {
    expect(service).toBeTruthy();
  }));
});
