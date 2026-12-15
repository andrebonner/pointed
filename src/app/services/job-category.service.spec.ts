/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { JobCategoryService } from './job-category.service';

describe('Service: JobCategory', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [JobCategoryService]
    });
  });

  it('should ...', inject([JobCategoryService], (service: JobCategoryService) => {
    expect(service).toBeTruthy();
  }));
});
