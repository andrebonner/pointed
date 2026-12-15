/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { AlertDialogService } from './alert-dialog.service';

describe('Service: AlertDialog', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AlertDialogService]
    });
  });

  it('should ...', inject([AlertDialogService], (service: AlertDialogService) => {
    expect(service).toBeTruthy();
  }));
});
