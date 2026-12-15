/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { JobCandidateAttachmentService } from './job-candidate-attachment.service';

describe('Service: JobCandidateAttachment', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [JobCandidateAttachmentService]
    });
  });

  it('should ...', inject([JobCandidateAttachmentService], (service: JobCandidateAttachmentService) => {
    expect(service).toBeTruthy();
  }));
});
