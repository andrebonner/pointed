import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { EmpDependent } from 'src/app/models/emp-dependent';
import { Employee } from 'src/app/models/employee';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { AuthService } from 'src/app/services/auth.service';
import { CountryService } from 'src/app/services/country.service';
import { EmpDependentService } from 'src/app/services/emp-dependent.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ModalDialogService } from 'src/app/services/modal-dialog.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-dependents',
  templateUrl: './dependents.component.html',
  styleUrls: ['./dependents.component.scss'],
})
export class DependentsComponent implements OnInit {
  public employee: Employee;
  public dependents: EmpDependent[];
  public _dependent: EmpDependent;
  public id: number;
  public show_form: boolean;

  constructor(
    private _router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private employeeService: EmployeeService,
    private dependentService: EmpDependentService,
    private countryService: CountryService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService,
    private modalDialog: ModalDialogService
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
    this._dependent = {
      id: 0,
      emp_number: 0,
      ed_name: '',
      ed_relationship: '',
      ed_seqno: 0,
    };
  }

  ngOnInit() {
    if (this._router.url == '/profile') {
      let user = this.authService.getUser();
      this.employee = user.employee;
    }
  }

  ngAfterContentChecked() {
    if (this.employeeService.employee && !this.employee.emp_number) {
      this.employeeService.getCurEmployee().subscribe((employee) => {
        this.employee = employee;
        this.dependents = employee.emp_dependents;
      });
    }
  }

  addDependent() {
    this.show_form = true;
    this._dependent = {
      id: 0,
      emp_number: 0,
      ed_name: '',
      ed_relationship: '',
      ed_seqno: 0,
    };
  }

  editDependent(dependent: EmpDependent) {
    this.show_form = true;
    this._dependent = dependent;
  }

  deleteDependent(dependent: EmpDependent) {
    this.modalDialog.open('confirm', {
      title: 'Delete Dependent',
      text: 'Are you sure you want to delete employee dependent?',
      ok_button: 'Delete',
      cancel_button: 'Cancel',
      type: 'danger',
      ok_button_func: () => {
        this.loading.show();
        this.dependentService
          .deleteEmpDependent(dependent.id)
          .subscribe((res) => {
            this.toast.sendMessage(
              'Dependent deleted successfully!',
              'success'
            );
            this.modalDialog.close('confirm');
            const id = this.dependents.findIndex((x) => {
              return x.id === dependent.id;
            });
            this.dependents.splice(id, 1);
            this.loading.hide();
          });
      },
    });
  }

  hideForm() {
    this.show_form = false;
  }

  onSubmit(form: any) {
    if (this._dependent.id) {
      this.loading.show();
      this.dependentService
        .updateEmpDependent(this._dependent, this._dependent.id)
        .subscribe((dependent) => {
          this._dependent = dependent;
          this.loading.hide();
          this.toast.sendMessage('Dependent was saved successfully!', 'info');
          const id = this.dependents.findIndex((x) => {
            return x.id === this._dependent.id;
          });
          this.dependents[id] = this._dependent;
        });
    } else {
      this.loading.show();
      this._dependent.emp_number = this.employee.emp_number;
      this.dependentService
        .createEmpDependent(this._dependent)
        .subscribe((dependent) => {
          this._dependent = dependent;
          this.loading.hide();
          this.alert.success(
            'Dependents',
            'Dependent was created successfully!'
          );
          this.dependents.push(this._dependent);
          this.show_form = false;
        });
    }
  }
}
