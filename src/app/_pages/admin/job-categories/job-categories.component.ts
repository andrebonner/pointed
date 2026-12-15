import { Component, OnInit } from '@angular/core';
import { JobCategory } from 'src/app/models/job-category';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { JobCategoryService } from 'src/app/services/job-category.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-job-categories',
  templateUrl: './job-categories.component.html',
  styleUrls: ['./job-categories.component.scss'],
})
export class JobCategoriesComponent implements OnInit {
  public jobCategories: JobCategory[];
  public _jobCategory: JobCategory;
  public show_form: boolean;
  public records: any;

  constructor(
    private jobCategoryService: JobCategoryService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService
  ) {
    this.show_form = false;
    this._jobCategory = {
      id: 0,
      name: '',
    };
  }

  ngOnInit() {
    this.getRecords(1);
  }

  getRecords(val: number) {
    this.loading.show();
    this.jobCategoryService.getJobCategories(val).subscribe((response) => {
      this.jobCategories = response.data;
      this.records = response;
      this.loading.hide();
    });
  }

  addJobCategory() {
    this.show_form = true;
    this._jobCategory = { id: 0, name: '' };
  }

  editJobCategory(_jobCategory) {
    this.show_form = true;
    this._jobCategory = _jobCategory;
  }

  hideForm() {
    this.show_form = false;
  }
  onSubmit(form: any) {
    if (this._jobCategory.id) {
      this.loading.show();
      this.jobCategoryService
        .updateJobCategory(this._jobCategory, this._jobCategory.id)
        .subscribe(
          (_jobCategory) => {
            const id = this.jobCategories.findIndex((x) => {
              return x.id == this._jobCategory.id;
            });
            this.jobCategories[id] = _jobCategory;
            this.toast.sendMessage('Job Category saved successfully', 'info');
            this.alert.info(
              'Job Categories',
              'Job Category saved successfully'
            );
            this.show_form = false;
            this.loading.hide();
          },
          (error) => {
            this.loading.hide();
          }
        );
    } else {
      this.loading.show();
      this.jobCategoryService.createJobCategory(this._jobCategory).subscribe(
        (_jobCategory) => {
          this._jobCategory = _jobCategory;
          this.jobCategories.push(_jobCategory);
          this.toast.sendMessage(
            'Job Category created successfully',
            'success'
          );
          this.alert.success(
            'Job Categories',
            'Job Category created successfully'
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
