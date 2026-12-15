import { Component, OnInit } from '@angular/core';
import { JobVacancy } from 'src/app/models/job-vacancy';
import { JobVacancyService } from 'src/app/services/job-vacancy.service';
import { LoaderService } from 'src/app/services/loader.service';

@Component({
  selector: 'app-vacancies',
  templateUrl: './vacancies.component.html',
  styleUrls: ['./vacancies.component.scss'],
})
export class VacanciesComponent implements OnInit {
  public vacancies: JobVacancy;
  public records: any;

  constructor(
    private vacancyService: JobVacancyService,
    private loading: LoaderService
  ) {}

  ngOnInit() {
    this.getRecords(1);
  }
  getRecords(val) {
    this.loading.show();
    this.vacancyService.getVacancies(val).subscribe(
      (response) => {
        this.vacancies = response.data;
        this.records = response;
        this.loading.hide();
      },
      (error) => {
        this.loading.hide();
      }
    );
  }
}
