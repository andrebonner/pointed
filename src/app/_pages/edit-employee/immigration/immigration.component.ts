import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Country } from 'src/app/models/country';
import { EmpPassport } from 'src/app/models/emp-passport';
import { Employee } from 'src/app/models/employee';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { AuthService } from 'src/app/services/auth.service';
import { CountryService } from 'src/app/services/country.service';
import { EmpPassportService } from 'src/app/services/emp-passport.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ModalDialogService } from 'src/app/services/modal-dialog.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-immigration',
  templateUrl: './immigration.component.html',
  styleUrls: ['./immigration.component.scss'],
})
export class ImmigrationComponent implements OnInit {
  public employee: Employee;
  public immigrations: EmpPassport[];
  public _immigration: EmpPassport;
  public countries: Country[];
  public id: number;
  public show_form: boolean;

  constructor(
    private _router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private employeeService: EmployeeService,
    private countryService: CountryService,
    private passportService: EmpPassportService,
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
    this._immigration = {
      id: 0,
      emp_number: 0,
      ep_passport_num: '',
      ep_seqno: 0,
    };
  }

  ngOnInit() {
    if (this._router.url == '/profile') {
      let user = this.authService.getUser();
      this.employee = user.employee;
    }

    this.countryService.getCountries(0).subscribe((countries) => {
      this.countries = countries;
    });
  }

  ngAfterContentChecked() {
    if (this.employeeService.employee && !this.employee.emp_number) {
      this.employeeService.getCurEmployee().subscribe((employee) => {
        this.employee = employee;
        this.immigrations = employee.emp_passports;
      });
    }
  }

  addImmigration() {
    this.show_form = true;
    this._immigration = {
      id: 0,
      emp_number: 0,
      ep_passport_num: '',
      ep_seqno: 0,
    };
  }
  editImmigration(passport: EmpPassport) {
    this.show_form = true;
    this._immigration = passport;
  }

  deleteImmigration(passport: EmpPassport) {
    this.modalDialog.open('confirm', {
      title: 'Delete Emergency Contact',
      text: 'Are you sure you want to delete employee emergency contact?',
      ok_button: 'Delete',
      cancel_button: 'Cancel',
      type: 'danger',
      ok_button_func: () => {
        this.loading.show();
        this.passportService.deleteEmpPassport(passport.id).subscribe((res) => {
          this.toast.sendMessage(
            'Immigration deleted successfully!',
            'success'
          );
          this.modalDialog.close('confirm');
          const id = this.immigrations.findIndex((x) => {
            return x.id === passport.id;
          });
          this.immigrations.splice(id, 1);
          this.loading.hide();
        });
      },
    });
  }

  hideForm() {
    this.show_form = false;
  }

  onSubmit(form: any) {
    if (this._immigration.id) {
      this.loading.show();
      // call update method on passport service
      this.passportService
        .updateEmpPassport(this._immigration, this._immigration.id)
        .subscribe((passport) => {
          this._immigration = passport;
          // show toast to indicate immigration was updated
          this.toast.sendMessage('Immigration was saved successfully!', 'info');
          // find index and update from immigration array
          const id = this.immigrations.findIndex((x) => x.id === passport.id);
          // get the country to add to the immigrations array
          const country = this.countries.find(
            (country) => country.cou_code === passport.cou_code
          );
          this._immigration.country = country;
          this.immigrations[id] = this._immigration;
          this.loading.hide();
        });
    } else {
      this.loading.show();
      // call create method on passport service
      this.passportService
        .createEmpPassport(this._immigration)
        .subscribe((passport) => {
          this._immigration = passport;
          // get the country to add to the immigrations array
          const country = this.countries.find(
            (country) => country.cou_code === passport.cou_code
          );
          this._immigration.country = country;
          // push new passport into immigration array
          this.immigrations.push(this._immigration);
          // display alert to indicate immigration was created
          this.alert.success(
            'Immigration',
            'Immigration was created successfully!'
          );
          this.loading.hide();
          this.show_form = false;
        });
    }
  }
}
