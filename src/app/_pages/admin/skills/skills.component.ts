import { Component, OnInit } from '@angular/core';
import * as _ from 'lodash';
import { Skill } from 'src/app/models/skill';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { LoaderService } from 'src/app/services/loader.service';
import { SkillService } from 'src/app/services/skill.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
})
export class SkillsComponent implements OnInit {
  public skills: Skill[];
  public _skill: Skill;
  public show_form: boolean;
  public records: any;

  constructor(
    private skillService: SkillService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService
  ) {
    this._skill = {
      id: 0,
      name: '',
    };
  }

  ngOnInit() {
    this.getRecords(1);
  }

  getRecords(val: number) {
    this.loading.show();
    this.skillService.getSkills(val).subscribe((response) => {
      this.skills = response.data;
      this.records = response;
      this.loading.hide();
    });
  }

  addSkill() {
    this.show_form = true;
    this._skill = {
      id: 0,
      name: '',
    };
  }
  editSkill(_skill) {
    this.show_form = true;
    this._skill = _skill;
  }

  hideForm() {
    this.show_form = false;
  }
  onSubmit(form: any) {
    if (this._skill.id) {
      this.loading.show();
      this.skillService
        .updateSkill(this._skill, this._skill.id)
        .subscribe((_skill) => {
          this._skill = _skill;
          this.toast.sendMessage('Skill saved successfully', 'info');
          this.alert.info('Skills', 'Skill saved successfully');
          this.loading.hide();
        });
    } else {
      this.loading.show();
      this.skillService.createSkill(this._skill).subscribe((_skill) => {
        this._skill = _skill;
        this.toast.sendMessage('Skill created successfully', 'success');
        this.alert.success('Skills', 'Skill created successfully');
        this.show_form = false;
        this.loading.hide();
      });
    }
  }
}
