/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { JobSpecAttachmentService } from './job-spec-attachment.service';

describe('Service: JobSpecAttachment', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [JobSpecAttachmentService]
    });
  });

  it('should ...', inject([JobSpecAttachmentService], (service: JobSpecAttachmentService) => {
    expect(service).toBeTruthy();
  }));
});
