import { Component, OnInit } from '@angular/core';
import { Country } from 'src/app/models/country';
import { GenInfo } from 'src/app/models/gen-info';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { CountryService } from 'src/app/services/country.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { GenInfoService } from 'src/app/services/gen-info.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss'],
})
export class AdminComponent implements OnInit {
  public gen_info: GenInfo;
  public num_employees: number;
  public countries: Country[];

  constructor(
    private genInfoService: GenInfoService,
    private employeeService: EmployeeService,
    private countryService: CountryService,
    private loading: LoaderService,
    private toast: ToastService,
    private alert: AlertDialogService
  ) {
    this.gen_info = {
      name: 'Serenity Webs',
      country: 'JM',
      province: 'Kingston',
      city: 'Kingston',
      street1: '123 Test way',
      zip_code: '0000',
    };
  }

  ngOnInit() {
    this.loading.show();
    this.genInfoService.getGenInfo().subscribe((gen_info) => {
      this.gen_info = gen_info;
      this.loading.hide();
    });
    this.employeeService.getEmployees().subscribe((response) => {
      this.num_employees = response.total;
    });

    this.countryService.getCountries(0).subscribe((countries) => {
      this.countries = countries;
    });
  }

  disableForm(form: any) {
    return form.invalid || (form.dirty && form.touched);
  }

  onSubmit(form: any) {
    this.loading.show();
    this.genInfoService.saveGenInfo(this.gen_info).subscribe((gen_info) => {
      this.gen_info = gen_info;
      this.toast.sendMessage('General Info saved Successfully!', 'info');
      this.alert.info('Genral Information', 'General Info saved Successfully!');
      this.loading.hide();
    });
  }
}
