import { Component, OnInit } from '@angular/core';
import { IsLoadingService } from '@service-work/is-loading';
import { Employee } from 'src/app/models/employee';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ModalDialogService } from 'src/app/services/modal-dialog.service';
import { ModalService } from 'src/app/services/modal.service';
@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.scss'],
})
export class EmployeesComponent implements OnInit {
  public display_mode: string;
  public employees: Employee[];
  public records: any;

  constructor(
    private employeeService: EmployeeService,
    private modal: ModalService,
    private modalDialog: ModalDialogService,
    private alertDialog: AlertDialogService,
    private loading: LoaderService
  ) {
    this.display_mode = window.localStorage.getItem('emp_display_mode');
  }

  ngOnInit() {
    this.display_mode = this.display_mode ? this.display_mode : 'list';
    this.getRecords(1);
  }

  getRecords(val) {
    this.loading.show();
    this.employeeService.getEmployees(val).subscribe(
      (response) => {
        this.employees = response.data;
        this.records = response;
        this.loading.hide();
      },
      (error) => {
        this.loading.hide();
      }
    );
  }

  openModal() {
    this.modal.open('hire_emp');
  }

  importEmployees() {
    this.modalDialog.open('confirm', {
      title: 'Import Employees',
      text: 'Are you sure you want to export employees data?',
      ok_button: 'Import',
      ok_button_func: () => {
        this.alertDialog.open('notification', {
          type: 'success',
          title: 'Success',
          text: 'Done correct',
          ok_button: 'Continue',
        });
      },
      cancel_button: 'Cancel',
      type: 'info',
    });
  }

  exportEmployees() {
    this.modalDialog.open('confirm', {
      title: 'Export Employees',
      text: 'Are you sure you want to export employees data?',
      ok_button: 'Export',
      cancel_button: 'Cancel',
      type: 'info',
    });
  }

  switch(mode: string) {
    this.display_mode = mode;
    window.localStorage.setItem('emp_display_mode', mode);
  }
}
