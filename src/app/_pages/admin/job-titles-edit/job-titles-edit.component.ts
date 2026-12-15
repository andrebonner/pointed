import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { JobSpecAttachment } from 'src/app/models/job-spec-attachment';
import { JobTitle } from 'src/app/models/job-title';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { JobSpecAttachmentService } from 'src/app/services/job-spec-attachment.service';
import { JobTitleService } from 'src/app/services/job-title.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-job-titles-edit',
  templateUrl: './job-titles-edit.component.html',
  styleUrls: ['./job-titles-edit.component.scss'],
})
export class JobTitlesEditComponent implements OnInit {
  public job_title: JobTitle;
  public job_spec_attachment: JobSpecAttachment;
  public check_current: number;
  public attachment: File;

  constructor(
    private jobTitleService: JobTitleService,
    private jobSpecAttachmentService: JobSpecAttachmentService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService,
    private _router: Router,
    private activatedRoute: ActivatedRoute
  ) {
    this.job_title = {
      id: 0,
      job_title: '',
      job_description: '',
    };

    this.job_spec_attachment = {
      id: 0,
      job_title_id: 0,
      file_content: '',
      file_name: '',
    };
  }

  ngOnInit() {
    let id = +this.activatedRoute.snapshot.paramMap.get('id');
    if (id > 0) {
      this.loading.show();
      this.jobTitleService.getJobTitle(id).subscribe((job_title) => {
        this.job_title = job_title;
        this.job_spec_attachment = this.job_title.job_specification_attachment;
        if (this.job_spec_attachment?.id) {
          this.jobSpecAttachmentService
            .getJobSpecAttachment(
              this.job_title.job_specification_attachment.id
            )
            .subscribe((job_spec_attachment) => {
              this.job_spec_attachment = job_spec_attachment;
            });
        }
        this.loading.hide();
      });
    }
  }
  addSpecification(event) {
    // called each time file input changes
    if (event.target.files && event.target.files[0]) {
      var reader = new FileReader();

      reader.readAsDataURL(event.target.files[0]); // read file as data url
      this.attachment = <File>event.target.files[0];
      reader.onload = (event) => {
        // called once readAsDataURL is completed
        //this.image_url = event.target.result.toString();
      };
    }
  }

  doCheckCurrent(value: number) {
    switch (value) {
      case 1:
        // Keep Current Job Spec Attachment
        this.job_title.job_specification_attachment = this.job_spec_attachment;
        break;
      case 2:
        // Delete Current Job Spec Attachment
        this.job_title.job_specification_attachment.id = 0;
        break;
      case 3:
        // Replace Current Job Spec Attachment
        this.job_title.job_specification_attachment.job_title_id = 0;
        break;
    }
  }
  onSubmit(form: any) {
    if (this.job_title.id) {
      this.loading.show();
      this.jobTitleService
        .updateJobTitle(this.job_title, this.job_title.id)
        .subscribe(
          (job_title) => {
            this.job_title = job_title;
            if (this.attachment) {
              const formData: FormData = new FormData();
              formData.append('job_title_id', this.job_title.id.toString());
              formData.append('file_content', this.attachment);

              if (this.job_spec_attachment?.id) {
                this.jobSpecAttachmentService
                  .updateJobSpecAttachment(
                    formData,
                    this.job_spec_attachment.id
                  )
                  .subscribe((job_spec_attachment) => {
                    this.job_spec_attachment = job_spec_attachment;
                    this.toast.sendMessage(
                      'Job Specification Attachment saved successfully',
                      'info'
                    );
                  });
              } else {
                this.jobSpecAttachmentService
                  .createJobSpecAttachment(formData)
                  .subscribe((job_spec_attachment) => {
                    this.job_spec_attachment = job_spec_attachment;
                    this.toast.sendMessage(
                      'Job Specification Attachment created successfully',
                      'success'
                    );
                  });
              }
            } else {
              if (this.job_title.job_specification_attachment) {
                this.jobSpecAttachmentService
                  .deleteJobSpecAttachment(this.job_spec_attachment.id)
                  .subscribe((response) => {
                    this.toast.sendMessage(
                      'Job Specification Attachment delete successfully',
                      'info'
                    );
                  });
              }
            }
            this.toast.sendMessage('Job Title saved successfully', 'info');
            this.alert.info('Job Title', 'Job Title saved successfully');
            this.loading.hide();
          },
          (error) => {
            this.loading.hide();
          }
        );
    } else {
      this.loading.show();
      this.jobTitleService.createJobTitle(this.job_title).subscribe(
        (job_title) => {
          this.job_title = job_title;

          if (this.attachment) {
            const formData: FormData = new FormData();
            formData.append('job_title_id', this.job_title.id.toString());
            formData.append('file_content', this.attachment);

            this.jobSpecAttachmentService
              .createJobSpecAttachment(formData)
              .subscribe((job_spec_attachment) => {
                this.job_spec_attachment = job_spec_attachment;
                this.toast.sendMessage(
                  'Job Specification Attachment created successfully',
                  'success'
                );
              });
          }
          this.toast.sendMessage('Job Title created successfully', 'success');
          this.alert.info('Job Title', 'Job Title created successfully');
          this._router.navigateByUrl(
            '/admin/job-titles/edit/' + this.job_title.id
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
