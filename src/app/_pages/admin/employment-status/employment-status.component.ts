import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EmploymentStatus } from 'src/app/models/employment-status';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { EmployeeStatusService } from 'src/app/services/employee-status.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-employment-status',
  templateUrl: './employment-status.component.html',
  styleUrls: ['./employment-status.component.scss'],
})
export class EmploymentStatusComponent implements OnInit {
  public employment_statuses: EmploymentStatus[];
  public _employment_status: EmploymentStatus;
  public show_form: boolean;
  public records: any;

  constructor(
    private employmentStatusService: EmployeeStatusService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private _router: Router,
    private toast: ToastService
  ) {
    this._employment_status = {
      id: 0,
      name: '',
    };
  }

  ngOnInit() {
    this.loading.show();
    this.employmentStatusService
      .getEmploymentStatuses()
      .subscribe((response) => {
        this.employment_statuses = response.data;
        this.records = response;
        this.loading.hide();
      });
  }

  getRecords(val: number) {
    this.loading.show();
    this.employmentStatusService
      .getEmploymentStatuses(val)
      .subscribe((response) => {
        this.employment_statuses = response.data;
        this.records = response;
        this.loading.hide();
      });
  }

  addEmploymentStatus() {
    this.show_form = true;
    this._employment_status = { id: 0, name: '' };
  }

  editEmploymentStatus(_employment_status) {
    this.show_form = true;
    this._employment_status = _employment_status;
  }

  hideForm() {
    this.show_form = false;
  }

  onSubmit(form: any) {
    if (this._employment_status.id) {
      this.loading.show();
      this.employmentStatusService
        .updateEmploymentStatus(
          this._employment_status,
          this._employment_status.id
        )
        .subscribe(
          (employmentStatus) => {
            this._employment_status = employmentStatus;
            this.toast.sendMessage(
              'Employment Status saved successfully',
              'info'
            );
            this.alert.info(
              'Employment Status',
              'Employment Status saved successfully'
            );
            this.loading.hide();
          },
          (error) => {
            this.loading.hide();
          }
        );
    } else {
      this.loading.show();
      this.employmentStatusService
        .createEmploymentStatus(this._employment_status)
        .subscribe(
          (employmentStatus) => {
            this._employment_status = employmentStatus;
            this.toast.sendMessage(
              'Employment Status created successfully',
              'success'
            );
            this.alert.success(
              'Employment Status',
              'Employment Status created successfully'
            );
            this.loading.hide();
          },
          (error) => {
            this.loading.hide();
          }
        );
    }
  }
}
