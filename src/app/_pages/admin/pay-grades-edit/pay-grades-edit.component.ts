import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as _ from 'lodash';
import { CurrencyType } from 'src/app/models/currency-type';
import { PayGrade } from 'src/app/models/pay-grade';
import { PayGradeCurrency } from 'src/app/models/pay-grade-currency';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { CurrencyTypeService } from 'src/app/services/currency-type.service';
import { LoaderService } from 'src/app/services/loader.service';
import { PayGradeCurrencyService } from 'src/app/services/pay-grade-currency.service';
import { PayGradeService } from 'src/app/services/pay-grade.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-pay-grades-edit',
  templateUrl: './pay-grades-edit.component.html',
  styleUrls: ['./pay-grades-edit.component.scss'],
})
export class PayGradesEditComponent implements OnInit {
  public pay_grade: PayGrade;
  public pay_grade_currencies: PayGradeCurrency[];
  public _pay_grade_currency: PayGradeCurrency;
  public currency_types: CurrencyType[];
  public show_form: boolean;
  public records: any;

  constructor(
    private payGradeService: PayGradeService,
    private payGradeCurrencyService: PayGradeCurrencyService,
    private currencyTypeService: CurrencyTypeService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private activatedRoute: ActivatedRoute,
    private _router: Router,
    private toast: ToastService
  ) {
    this.pay_grade = {
      id: 0,
      name: '',
    };

    this._pay_grade_currency = {
      link: '',
      pay_grade_id: 0,
      currency_id: '',
    };
  }

  ngOnInit() {
    let id = +this.activatedRoute.snapshot.paramMap.get('id');
    if (id) {
      this.loading.show();
      this.payGradeService.getPayGrade(id).subscribe((payGrade) => {
        this.pay_grade = payGrade;
        this.loading.hide();
      });

      this.currencyTypeService
        .getCurrencyTypes(0)
        .subscribe((currencyTypes) => {
          this.currency_types = currencyTypes;
        });
    }
  }

  showForm() {
    this.show_form = true;
    this._pay_grade_currency = {
      link: '',
      pay_grade_id: 0,
      currency_id: '',
    };
  }

  hideForm() {
    this.show_form = false;
  }

  editPayGradeCurrency(payGradeCurrency) {
    this.show_form = true;
    this._pay_grade_currency = payGradeCurrency;
  }

  onPayGradeSubmit(form: any) {
    if (this.pay_grade.id) {
      this.loading.show();
      this.payGradeService
        .updatePayGrade(this.pay_grade, this.pay_grade.id)
        .subscribe(
          (payGrade) => {
            this.pay_grade = payGrade;
            this.toast.sendMessage('Pay Grade saved successfully', 'info');
            this.alert.info('Pay Grades', 'Pay Grade saved successfully');
            this.loading.hide();
          },
          (error) => {
            this.loading.hide();
          }
        );
    } else {
      this.loading.show();
      this.payGradeService.createPayGrade(this.pay_grade).subscribe(
        (payGrade) => {
          this.pay_grade = payGrade;
          this.toast.sendMessage('Pay Grade created successfully', 'success');
          this.alert.success('Pay Grades', 'Pay Grade created successfully');
          this._router.navigateByUrl(
            '/admin/pay-grades/edit/' + this.pay_grade.id
          );
          this.loading.hide();
        },
        (error) => {
          this.loading.hide();
        }
      );
    }
  }

  onCurrencySubmit(form: any) {
    if (this._pay_grade_currency.link) {
      this.loading.show();
      this.payGradeCurrencyService
        .updatePayGradeCurrency(
          this._pay_grade_currency,
          this._pay_grade_currency.link
        )
        .subscribe(
          (payGradeCurrency) => {
            this._pay_grade_currency = payGradeCurrency;
            this.toast.sendMessage(
              'Pay Grade Currency saved successfully',
              'info'
            );
            this.loading.hide();
          },
          (error) => {
            this.loading.hide();
          }
        );
    } else {
      this.loading.show();
      this._pay_grade_currency.pay_grade_id = this.pay_grade.id;
      this.payGradeCurrencyService
        .createPayGradeCurrency(this._pay_grade_currency)
        .subscribe(
          (payGradeCurrency) => {
            this._pay_grade_currency = payGradeCurrency;
            this.pay_grade.currencies.push(payGradeCurrency);
            this.toast.sendMessage(
              'Pay Grade Currency created successfully',
              'success'
            );
            this.show_form = false;
            this.loading.hide();
          },
          (error) => {
            this.loading.hide();
          }
        );
    }
  }
}
