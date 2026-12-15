import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from 'src/app/models/employee';
import { JobTitle } from 'src/app/models/job-title';
import { JobVacancy } from 'src/app/models/job-vacancy';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { JobTitleService } from 'src/app/services/job-title.service';
import { JobVacancyService } from 'src/app/services/job-vacancy.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-vacancies-edit',
  templateUrl: './vacancies-edit.component.html',
  styleUrls: ['./vacancies-edit.component.scss'],
})
export class VacanciesEditComponent implements OnInit {
  public job_vacancy: JobVacancy;
  public job_titles: JobTitle[];
  public empResults: Employee[];
  public emp_full_name: string;

  constructor(
    private jobVacancyService: JobVacancyService,
    private jobTitleService: JobTitleService,
    private employeeService: EmployeeService,
    private activatedRoute: ActivatedRoute,
    private _router: Router,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService
  ) {
    this.job_vacancy = {
      id: 0,
      job_title_code: 0,
      hiring_manager_id: 0,
      name: '',
      description: '',
      no_of_positions: 0,
      status: 0,
      published_in_feed: false,
      defined_time: new Date(),
      updated_time: new Date(),
    };
  }

  ngOnInit() {
    let id = +this.activatedRoute.snapshot.paramMap.get('id');
    if (id) {
      this.loading.show();
      this.jobVacancyService.getVacancy(id).subscribe((job_vacancy) => {
        this.job_vacancy = job_vacancy;
        this.emp_full_name = this.job_vacancy.hiring_manager.emp_full_name;
        this.loading.hide();
      });
    }
    this.jobTitleService.getJobTitles(0).subscribe((job_titles) => {
      this.job_titles = job_titles;
    });
  }
  searchEmployee(search: string) {
    if (this.job_vacancy.id) return;
    // search employee listing
    let arrSearch = search.split(' ');
    let arrKeys = ['emp_firstname', 'emp_middle_name', 'emp_lastname'];
    let s = {};

    for (var i = 0; i < arrSearch.length; i++) {
      s[arrKeys[i]] = arrSearch[i];
    }

    this.employeeService.searchEmployees(s).subscribe((employees) => {
      if (employees.length > 0) {
        this.empResults = employees;
      } else {
        this.toast.sendMessage('No data returned', 'danger');
      }
    });
  }

  selectEmployee(emp: Employee) {
    this.job_vacancy.hiring_manager_id = emp.emp_number;
    this.emp_full_name = emp.emp_full_name;
    this.empResults = [];
  }
  onSubmit(form: any) {
    if (this.job_vacancy.id) {
      this.loading.show();
      this.jobVacancyService
        .updateVacancy(this.job_vacancy, this.job_vacancy.id)
        .subscribe(
          (job_vacancy) => {
            this.job_vacancy = job_vacancy;
            this.toast.sendMessage(
              'Job Vacancy has been saved successfully!',
              'info'
            );
            this.alert.info(
              'Job Vacancy',
              'Job Vacancy has been saved successfully!'
            );
            this.loading.hide();
          },
          (error) => {
            this.loading.hide();
          }
        );
    } else {
      this.loading.show();
      this.jobVacancyService.createJobVacancy(this.job_vacancy).subscribe(
        (job_vacancy) => {
          this.job_vacancy = job_vacancy;
          this.toast.sendMessage(
            'Job Vacancy has been created successfully!',
            'success'
          );
          this.alert.success(
            'Job Vacancy',
            'Job Vacancy has been created successfully!'
          );
          this._router.navigateByUrl(
            '/recruitment/vacancies/edit/' + this.job_vacancy.id
          );
          this.loading.hide();
        },
        (error) => {
          this.loading.hide();
        }
      );
    }
  }
}
