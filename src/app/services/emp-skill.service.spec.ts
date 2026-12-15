/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EmpSkillService } from './emp-skill.service';

describe('Service: EmpSkill', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EmpSkillService]
    });
  });

  it('should ...', inject([EmpSkillService], (service: EmpSkillService) => {
    expect(service).toBeTruthy();
  }));
});
