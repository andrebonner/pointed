import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PayGrade } from 'src/app/models/pay-grade';
import { LoaderService } from 'src/app/services/loader.service';
import { PayGradeService } from 'src/app/services/pay-grade.service';

@Component({
  selector: 'app-pay-grades',
  templateUrl: './pay-grades.component.html',
  styleUrls: ['./pay-grades.component.scss'],
})
export class PayGradesComponent implements OnInit {
  public pay_grades: PayGrade[];
  public records: any;

  constructor(
    private payGradeService: PayGradeService,
    private loading: LoaderService,
    private _router: Router
  ) {}

  ngOnInit() {
    this.getRecords(1);
  }

  getRecords(val: number) {
    this.loading.show();
    this.payGradeService.getPayGrades(val).subscribe((response) => {
      this.pay_grades = response.data;
      this.records = response;
      this.loading.hide();
    });
  }

  editPayGrade(id: number) {
    this._router.navigateByUrl('/admin/pay-grades/edit/' + id);
  }
}
