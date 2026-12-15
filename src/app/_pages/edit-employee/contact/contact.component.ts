import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Country } from 'src/app/models/country';
import { Employee } from 'src/app/models/employee';
import { Province } from 'src/app/models/province';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { AuthService } from 'src/app/services/auth.service';
import { CountryService } from 'src/app/services/country.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ProvinceService } from 'src/app/services/province.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
})
export class ContactComponent implements OnInit {
  public contact: Employee;
  public countries: Country[];
  public provinces: Province[];
  public id: number;

  constructor(
    private _router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private employeeService: EmployeeService,
    private countryService: CountryService,
    private provinceService: ProvinceService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService
  ) {
    this.contact = {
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
  }

  ngOnInit() {
    this.id = 0;
    if (this._router.url == '/profile') {
      let user = this.authService.getUser();
      this.contact = user.employee;
    }

    this.countryService.getCountries(0).subscribe((countries) => {
      this.countries = countries;
    });
    this.provinceService
      .getProvinces(0)
      .subscribe((provinces) => (this.provinces = provinces));
  }

  ngAfterContentChecked() {
    if (this.employeeService.employee && !this.contact.emp_number) {
      this.employeeService.getCurEmployee().subscribe((employee) => {
        this.contact = employee;
        this.id = employee.emp_number;
      });
    }
  }

  onSubmit(form: any) {
    this.loading.show();
    this.employeeService
      .updateEmployee(this.contact, this.contact.emp_number)
      .subscribe((contact) => {
        this.contact = contact;

        this.toast.sendMessage('Employee saved successfully!', 'info');
        this.alert.info('Employee', 'Employee saved successfully!');
        if (this._router.url == '/profile') {
          this.authService.checkLogin().subscribe((res) => {
            if (res.success) {
              this.authService.setUser(res.user);
            }
          });
        }
        this.loading.hide();
      });
  }
}
