import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { EmpReportTo } from 'src/app/models/emp-report-to';
import { EmpReportingMethod } from 'src/app/models/emp-reporting-method';
import { Employee } from 'src/app/models/employee';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { AuthService } from 'src/app/services/auth.service';
import { CountryService } from 'src/app/services/country.service';
import { EmpReportToService } from 'src/app/services/emp-report-to.service';
import { EmpReportingMethodService } from 'src/app/services/emp-reporting-method.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ModalDialogService } from 'src/app/services/modal-dialog.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-report-to',
  templateUrl: './report-to.component.html',
  styleUrls: ['./report-to.component.scss'],
})
export class ReportToComponent implements OnInit {
  public employee: Employee;
  public empResults: Employee[];
  public supervisors: EmpReportTo[];
  public _supervisor: EmpReportTo;
  public subordinates: EmpReportTo[];
  public _subordinate: EmpReportTo;
  public reporting_methods: EmpReportingMethod[];
  public sup_full_name: string;
  public sub_full_name: string;
  public show_form: string;

  constructor(
    private _router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private employeeService: EmployeeService,
    private reportToService: EmpReportToService,
    private reportingMethodService: EmpReportingMethodService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private modalDialog: ModalDialogService,
    private toast: ToastService
  ) {
    this.employee = {
      emp_number: 0,
      emp_lastname: '',
      employee_id: '',
      emp_firstname: '',
      emp_street1: '',
      emp_zipcode: '',
      city_code: '',
      coun_code: '',
      provin_code: '',
    };

    this._subordinate = {
      id: 0,
      erep_sub_emp_number: 0,
      erep_sup_emp_number: 0,
      erep_reporting_mode: 0,
    };

    this._supervisor = {
      id: 0,
      erep_sub_emp_number: 0,
      erep_sup_emp_number: 0,
      erep_reporting_mode: 0,
    };
  }

  ngOnInit() {
    if (this._router.url == '/profile') {
      let user = this.authService.getUser();
      this.employee = user.employee;
    }

    this.reportingMethodService
      .getEmpReportingMethods(0)
      .subscribe((reporting_methods) => {
        this.reporting_methods = reporting_methods;
      });
  }

  ngAfterContentChecked() {
    if (this.employeeService.employee && !this.employee.emp_number) {
      this.employeeService.getCurEmployee().subscribe((employee) => {
        this.employee = employee;
        this.supervisors = employee.emp_supervisors.filter(
          (item) => item.erep_sup_emp_number != employee.emp_number
        );

        this.subordinates = employee.emp_subordinates.filter(
          (item) => item.erep_sub_emp_number != employee.emp_number
        );
      });
    }
  }

  addSupervisor() {
    this.show_form = 'supervisor';
    this._supervisor = {
      id: 0,
      erep_sub_emp_number: this.employee.emp_number,
      erep_sup_emp_number: 0,
      erep_reporting_mode: 0,
      erep_sup_emp_name: '',
    };
  }

  editSupervisor(supervisor: EmpReportTo) {
    this.show_form = 'supervisor';
    this._supervisor = supervisor;
  }

  deleteSupervisor(supervisor: EmpReportTo) {
    this.modalDialog.open('confirm', {
      title: 'Delete Supervisor',
      text: 'Are you sure you want to delete supervisor?',
      ok_button: 'Delete',
      cancel_button: 'Cancel',
      type: 'danger',
      ok_button_func: () => {
        this.loading.show();
        this.reportToService
          .deleteEmpReportTo(supervisor.id)
          .subscribe((res) => {
            this.toast.sendMessage(
              'Supervisor deleted successfully!',
              'success'
            );
            this.modalDialog.close('confirm');
            const id = this.supervisors.findIndex((x) => {
              return x.id === supervisor.id;
            });
            this.supervisors.splice(id, 1);
            this.loading.hide();
          });
      },
    });
  }

  addSubordinate() {
    this.show_form = 'subordinate';
    this._subordinate = {
      id: 0,
      erep_sub_emp_number: 0,
      erep_sup_emp_number: this.employee.emp_number,
      erep_reporting_mode: 0,
      erep_sub_emp_name: '',
    };
  }

  editSubordinate(subordinate: EmpReportTo) {
    this.show_form = 'subordinate';
    this._subordinate = subordinate;
  }

  deleteSubordinate(subordinate: EmpReportTo) {
    this.modalDialog.open('confirm', {
      title: 'Delete Subordinate',
      text: 'Are you sure you want to delete subordinate?',
      ok_button: 'Delete',
      cancel_button: 'Cancel',
      type: 'danger',
      ok_button_func: () => {
        this.loading.show();
        this.reportToService
          .deleteEmpReportTo(subordinate.id)
          .subscribe((res) => {
            this.toast.sendMessage(
              'Subordinate deleted successfully!',
              'success'
            );
            this.modalDialog.close('confirm');
            const id = this.subordinates.findIndex((x) => {
              return x.id === subordinate.id;
            });
            this.subordinates.splice(id, 1);
            this.loading.hide();
          });
      },
    });
  }

  hideForm() {
    this.show_form = '';
  }

  searchEmployee(search: string) {
    if (this._supervisor.id || this._subordinate.id) return;
    // search employee listing
    let arrSearch = search.split(' ');
    let arrKeys = ['emp_firstname', 'emp_middle_name', 'emp_lastname'];
    let s = {};

    for (var i = 0; i < arrSearch.length; i++) {
      s[arrKeys[i]] = arrSearch[i];
    }

    this.employeeService.searchEmployees(s).subscribe((response) => {
      if (response.total > 0) {
        this.empResults = response.data;
      } else {
        this.toast.sendMessage('No data returned', 'danger');
      }
    });
  }

  selectEmployee(emp: Employee) {
    // TODO: figure out which form is calling the method
    this._supervisor.erep_sup_emp_number = emp.emp_number;
    this._subordinate.erep_sub_emp_number = emp.emp_number;
    this._supervisor.erep_sup_emp_name = emp.emp_full_name;
    this._subordinate.erep_sub_emp_name = emp.emp_full_name;
    this.empResults = [];
  }
  onSubmit(form: any) {
    if (this._supervisor.id) {
      this.loading.show();
      this.reportToService
        .updateEmpReportTo(this._supervisor, this._supervisor.id)
        .subscribe((report_to) => {
          this._supervisor = report_to;
          const position = this.reporting_methods.findIndex(
            (reporting_method) =>
              reporting_method.reporting_method_id ===
              this._supervisor.erep_reporting_mode
          );
          const index = this.supervisors.findIndex(
            (supervisor) => supervisor.id === this._supervisor.id
          );
          this._supervisor.reporting_mode = this.reporting_methods[position];
          this.supervisors[index] = this._supervisor;
          this.loading.hide();
          this.toast.sendMessage('Supervisor updated successfully', 'info');
        });
    } else {
      if (this._supervisor.erep_sub_emp_number) {
        this.loading.show();
        this.reportToService
          .createEmpReportTo(this._supervisor)
          .subscribe((report_to) => {
            this._supervisor = report_to;
            this.supervisors.push(this._supervisor);
            this.loading.hide();
            this.alert.success('Supervisor', 'Supervisor saved successfully');
            this.show_form = '';
          });
      }
    }

    if (this._subordinate.id) {
      this.loading.show();
      this.reportToService
        .updateEmpReportTo(this._subordinate, this._subordinate.id)
        .subscribe((report_to) => {
          this._subordinate = report_to;
          const position = this.reporting_methods.findIndex(
            (reporting_method) =>
              reporting_method.reporting_method_id ===
              this._subordinate.erep_reporting_mode
          );
          const index = this.subordinates.findIndex(
            (subordinate) => subordinate.id === this._subordinate.id
          );
          this._subordinate.reporting_mode = this.reporting_methods[position];
          this.subordinates[index] = this._subordinate;
          this.loading.hide();
          this.toast.sendMessage('Subordinate updated successfully', 'info');
        });
    } else {
      if (this._subordinate.erep_sup_emp_number) {
        this.reportToService
          .createEmpReportTo(this._subordinate)
          .subscribe((report_to) => {
            this._subordinate = report_to;
            this.loading.hide();
            this.alert.success('Supervisor', 'Supervisor saved successfully');
            this.show_form = '';
          });
      }
    }
  }
}
