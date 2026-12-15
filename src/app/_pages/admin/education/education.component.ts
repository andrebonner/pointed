import { Component, OnInit } from '@angular/core';
import { Education } from 'src/app/models/education';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { EducationService } from 'src/app/services/education.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss'],
})
export class EducationComponent implements OnInit {
  public educations: Education[];
  public _education: Education;
  public show_form: boolean;
  public records: any;

  constructor(
    private educationService: EducationService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService
  ) {
    this._education = {
      id: 0,
      name: '',
    };
  }

  ngOnInit() {
    this.getRecords(1);
  }

  getRecords(val: number) {
    this.loading.show();
    this.educationService.getEducations(val).subscribe((response) => {
      this.educations = response.data;
      this.records = response;
      this.loading.hide();
    });
  }

  addEducation() {
    this.show_form = true;
    this._education = {
      id: 0,
      name: '',
    };
  }
  editEducation(_education) {
    this.show_form = true;
    this._education = _education;
  }

  hideForm() {
    this.show_form = false;
  }

  onSubmit(form: any) {
    if (this._education.id) {
      this.loading.show();
      this.educationService
        .updateEducation(this._education, this._education.id)
        .subscribe((_education) => {
          this._education = _education;
          this.toast.sendMessage('Education saved successfully', 'info');
          this.alert.info('Educations', 'Education saved successfully');
          this.loading.hide();
        });
    } else {
      this.loading.show();
      this.educationService
        .createEducation(this._education)
        .subscribe((_education) => {
          this._education = _education;
          this.toast.sendMessage('Education created successfully', 'success');
          this.alert.success('Educations', 'Education created successfully');
          this.show_form = false;
          this.loading.hide();
        });
    }
  }
}
