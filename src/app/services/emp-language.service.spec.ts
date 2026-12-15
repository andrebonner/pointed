/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpLanguageService } from './emp-language.service';

describe('Service: EmpLanguage', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpLanguageService]
    });
  });

  it('should ...', inject([EmpLanguageService], (service: EmpLanguageService) => {
    expect(service).toBeTruthy();
  }));
});
