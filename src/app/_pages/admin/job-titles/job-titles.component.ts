import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { JobTitle } from 'src/app/models/job-title';
import { JobTitleService } from 'src/app/services/job-title.service';
import { LoaderService } from 'src/app/services/loader.service';

@Component({
  selector: 'app-job-titles',
  templateUrl: './job-titles.component.html',
  styleUrls: ['./job-titles.component.scss'],
})
export class JobTitlesComponent implements OnInit {
  public job_titles: JobTitle[];
  public records: any;

  constructor(
    private jobTitleService: JobTitleService,
    private loading: LoaderService,
    private _router: Router
  ) {}

  ngOnInit() {
    this.getRecords(1);
  }

  getRecords(val) {
    this.loading.show();
    this.jobTitleService.getJobTitles(val).subscribe((response) => {
      this.job_titles = response.data;
      this.records = response;
      this.loading.hide();
    });
  }

  editJobTitle(id: number) {
    this._router.navigateByUrl('/admin/job-titles/edit/' + id);
  }
}
