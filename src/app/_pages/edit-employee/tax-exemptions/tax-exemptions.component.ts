import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { EmpUsTax } from 'src/app/models/emp-us-tax';
import { Employee } from 'src/app/models/employee';
import { Province } from 'src/app/models/province';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { AuthService } from 'src/app/services/auth.service';
import { ProvinceService } from 'src/app/services/province.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ToastService } from 'src/app/services/toast.service';
import { EmpUsTaxService } from 'src/app/services/emp-us-tax.service';

@Component({
  selector: 'app-tax-exemptions',
  templateUrl: './tax-exemptions.component.html',
  styleUrls: ['./tax-exemptions.component.scss'],
})
export class TaxExemptionsComponent implements OnInit {
  public employee: Employee;
  public _tax_exemption: EmpUsTax;
  public statuses: any;
  public states: Province[];
  public unemployment_states: any;
  public work_states: Province[];
  public id: number;

  constructor(
    private _router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private employeeService: EmployeeService,
    private provinceService: ProvinceService,
    private usTaxService: EmpUsTaxService,
    private loading: LoaderService,
    private alert: AlertDialogService,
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
    this._tax_exemption = {
      id: 0,
      emp_number: 0,
    };
  }

  ngOnInit() {
    this.id = 0;
    if (this._router.url == '/profile') {
      let user = this.authService.getUser();
      this.employee = user.employee;
    }

    this.provinceService.getProvinces(0).subscribe((provinces) => {
      this.states = provinces;
      this.unemployment_states = provinces;
      this.work_states = provinces;
    });

    this.statuses = [
      { code: 'SN', name: 'Single' },
      { code: 'MA', name: 'Married' },
      { code: 'NR', name: 'Non-Resident Alien' },
      { code: 'NA', name: 'Not Applicable' },
    ];
  }

  ngAfterContentChecked() {
    if (this.employeeService.employee && !this.employee.emp_number) {
      this.employeeService.getCurEmployee().subscribe((employee) => {
        this.employee = employee;
        if (employee.emp_us_tax) this._tax_exemption = employee.emp_us_tax;
        this._tax_exemption.emp_number = employee.emp_number;
      });
    }
  }

  onSubmit(form: any) {
    if (this._tax_exemption.id) {
      this.loading.show();
      this.usTaxService
        .updateEmpUsTax(this._tax_exemption, this._tax_exemption.id)
        .subscribe((usTax) => {
          this._tax_exemption = usTax;
          this.loading.hide();
          this.toast.sendMessage('Tax Exemption updated successfully', 'info');
        });
    } else {
      this.loading.show();
      this.usTaxService
        .createEmpUsTax(this._tax_exemption)
        .subscribe((usTax) => {
          this._tax_exemption = usTax;
          this.loading.hide();
          this.alert.success(
            'Tax Exemption',
            'Tax Exemption saved successfully'
          );
        });
    }
  }
}
