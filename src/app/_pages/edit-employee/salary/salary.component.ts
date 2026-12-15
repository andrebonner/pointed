import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CurrencyType } from 'src/app/models/currency-type';
import { EmpBasicSalary } from 'src/app/models/emp-basic-salary';
import { EmpDirectDebit } from 'src/app/models/emp-direct-debit';
import { Employee } from 'src/app/models/employee';
import { PayFrequency } from 'src/app/models/pay-frequency';
import { PayGrade } from 'src/app/models/pay-grade';
import { PayGradeCurrency } from 'src/app/models/pay-grade-currency';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { AuthService } from 'src/app/services/auth.service';
import { CountryService } from 'src/app/services/country.service';
import { CurrencyTypeService } from 'src/app/services/currency-type.service';
import { EmpBasicSalaryService } from 'src/app/services/emp-basic-salary.service';
import { EmpDirectDebitService } from 'src/app/services/emp-direct-debit.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ModalDialogService } from 'src/app/services/modal-dialog.service';
import { PayFrequencyService } from 'src/app/services/pay-frequency.service';
import { PayGradeCurrencyService } from 'src/app/services/pay-grade-currency.service';
import { PayGradeService } from 'src/app/services/pay-grade.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-salary',
  templateUrl: './salary.component.html',
  styleUrls: ['./salary.component.scss'],
})
export class SalaryComponent implements OnInit {
  public employee: Employee;
  public salaries: EmpBasicSalary[];
  public _salary: EmpBasicSalary;
  public pay_grades: PayGrade[];
  public pay_frequencies: PayFrequency[];
  public currencies: PayGradeCurrency[];
  public currency: PayGradeCurrency;
  public _direct_debit: EmpDirectDebit;
  public account_types: string[];
  public id: number;
  public show_form: boolean;
  public show_direct_deposit: boolean;
  public show_account_other: boolean;

  constructor(
    private _router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private employeeService: EmployeeService,
    private countryService: CountryService,
    private basicSalaryService: EmpBasicSalaryService,
    private directDebitService: EmpDirectDebitService,
    private payGradeService: PayGradeService,
    private payFrequencyService: PayFrequencyService,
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

    this._salary = {
      id: 0,
      emp_number: 0,
      currency_id: '',
    };

    this._direct_debit = {
      id: 0,
      salary_id: 0,
      dd_routing_num: '',
      dd_account: '',
      dd_amount: 0,
      dd_account_type: '',
      dd_transaction_type: '',
    };

    this.show_form = false;
    this.show_direct_deposit = false;
    this.show_account_other = false;

    this.account_types = ['SAVINGS', 'CHECKING', 'OTHER'];
  }

  ngOnInit() {
    if (this._router.url == '/profile') {
      let user = this.authService.getUser();
      this.employee = user.employee;
    }
    this.payGradeService.getPayGrades(0).subscribe((paygrades) => {
      this.pay_grades = paygrades;
    });
    this.payFrequencyService
      .getPayFrequencies(0)
      .subscribe((payfrequencies) => {
        this.pay_frequencies = payfrequencies;
      });
  }

  ngAfterContentChecked() {
    if (this.employeeService.employee && !this.employee.emp_number) {
      this.employeeService.getCurEmployee().subscribe((employee) => {
        this.employee = employee;
        this.salaries = employee.emp_basic_salaries;
      });
    }
  }

  addSalaryComponent() {
    this.show_form = true;
    this._salary = {
      id: 0,
      emp_number: 0,
      currency_id: '',
    };

    this._direct_debit = {
      id: 0,
      salary_id: 0,
      dd_routing_num: '',
      dd_account: '',
      dd_amount: 0,
      dd_account_type: '',
      dd_transaction_type: '',
    };
  }

  editSalaryComponent(salary: EmpBasicSalary) {
    this.show_form = true;
    this._salary = salary;
    this.setCurrencies(); // based on selected paygrade get list of currencies
    if (this._salary.direct_debit) {
      this._direct_debit = this._salary.direct_debit;
      this.show_direct_deposit = true;
    } else {
      this.show_direct_deposit = false;
      this._direct_debit = {
        id: 0,
        salary_id: 0,
        dd_routing_num: '',
        dd_account: '',
        dd_amount: 0,
        dd_account_type: '',
        dd_transaction_type: 'Sizzle',
      };
    }
  }

  // on pay grade selection change get list of currencies
  setCurrencies() {
    const selected = this._salary.sal_grd_code;
    const pay_grade: PayGrade = this.pay_grades.find(
      (grade) => grade.id === parseInt(selected.toString())
    );
    this.currencies = pay_grade?.currencies;
  }

  // on currency selection change get min salary and max salary
  setMinMaxSalaryAmount() {
    const selected = this._salary.currency_id;
    this.currency = this.currencies.find(
      (currency) => currency.currency_id === selected
    );
  }

  // on account type selection change to other show account type other field
  setAccountType() {
    this.show_account_other = this._direct_debit.dd_account_type === 'OTHER';
  }

  deleteSalary(salary: EmpBasicSalary) {
    this.modalDialog.open('confirm', {
      title: 'Delete Basic Salary',
      text: 'Are you sure you want to delete basic salary?',
      ok_button: 'Delete',
      cancel_button: 'Cancel',
      type: 'danger',
      ok_button_func: () => {
        this.loading.show();
        this.basicSalaryService
          .deleteEmpBasicSalary(salary.id)
          .subscribe((res) => {
            this.toast.sendMessage(
              'Basic Salary deleted successfully!',
              'success'
            );
            this.modalDialog.close('confirm');
            const id = this.salaries.findIndex((x) => {
              return x.id === salary.id;
            });
            this.salaries.splice(id, 1);
            this.loading.hide();
          });
      },
    });
  }

  hideForm() {
    this.show_form = false;
  }

  showDirectDebit() {
    this.show_direct_deposit = !this.show_direct_deposit;
  }

  onSubmit(form: any) {
    if (this._salary.id) {
      this.loading.show();
      this.basicSalaryService
        .updateEmpBasicSalary(this._salary, this._salary.id)
        .subscribe((salary) => {
          this._salary = salary;
          const index = this.salaries.findIndex(
            (sal) => sal.id === this._salary.id
          );
          this.salaries[index] = this._salary;
          this.loading.hide();
          if (this.show_direct_deposit) {
            this._direct_debit.salary_id = this._salary.id;
            if (this._salary.direct_debit) {
              this.directDebitService
                .updateEmpDirectDebit(this._direct_debit, this._direct_debit.id)
                .subscribe((direct_debit) => {
                  this._direct_debit = direct_debit;
                  this._salary.direct_debit = this._direct_debit;
                });
            } else {
              this._direct_debit.salary_id = this._salary.id;
              this.directDebitService
                .createEmpDirectDebit(this._direct_debit)
                .subscribe((direct_debit) => {
                  this._direct_debit = direct_debit;
                  this._salary.direct_debit = this._direct_debit;
                });
            }
          }
        });
    } else {
      this.loading.show();
      this._salary.emp_number = this.employee.emp_number;
      this.basicSalaryService
        .createEmpBasicSalary(this._salary)
        .subscribe((salary) => {
          this._salary = salary;
          this.salaries.push(salary);
          this.loading.hide();
          this.show_form = false;
          if (this.show_direct_deposit) {
            this._direct_debit.salary_id = this._salary.id;

            this.directDebitService
              .createEmpDirectDebit(this._direct_debit)
              .subscribe((direct_debit) => {
                this._direct_debit = direct_debit;
                this._salary.direct_debit = this._direct_debit;
              });
          }
        });
    }
  }
}
