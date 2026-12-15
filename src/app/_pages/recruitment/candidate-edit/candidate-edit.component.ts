import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { JobCandidate } from 'src/app/models/job-candidate';
import { JobCandidateAttachment } from 'src/app/models/job-candidate-attachment';
import { JobCandidateHistory } from 'src/app/models/job-candidate-history';
import { JobCandidateVacancy } from 'src/app/models/job-candidate-vacancy';
import { JobVacancy } from 'src/app/models/job-vacancy';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { JobCandidateAttachmentService } from 'src/app/services/job-candidate-attachment.service';
import { JobCandidateHistoryService } from 'src/app/services/job-candidate-history.service';
import { JobCandidateVacancyService } from 'src/app/services/job-candidate-vacancy.service';
import { JobCandidateService } from 'src/app/services/job-candidate.service';
import { JobVacancyService } from 'src/app/services/job-vacancy.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-candidate-edit',
  templateUrl: './candidate-edit.component.html',
  styleUrls: ['./candidate-edit.component.scss'],
})
export class CandidateEditComponent implements OnInit {
  public candidate: JobCandidate;
  public candidate_vacancy: JobCandidateVacancy;
  public vacancies: JobVacancy[];
  public candidate_attachment: JobCandidateAttachment;
  public candidate_history: JobCandidateHistory;
  public candidate_histories: JobCandidateHistory[];
  public check_current: number;
  public attachment: File;
  action = 'Application Initiated';
  action_id = 1;

  constructor(
    private candidateService: JobCandidateService,
    private candidateVacancyService: JobCandidateVacancyService,
    private vacancyService: JobVacancyService,
    private candidateAttachmentService: JobCandidateAttachmentService,
    private candidateHistoryService: JobCandidateHistoryService,
    private toast: ToastService,
    private alert: AlertDialogService,
    private loading: LoaderService,
    private activatedRoute: ActivatedRoute,
    private _router: Router
  ) {
    this.candidate = {
      id: 0,
      first_name: '',
      last_name: '',
      email: '',
      status: 1,
      mode_of_application: 1,
      date_of_application: new Date(),
    };

    this.candidate_vacancy = {
      id: 0,
      vacancy_id: 0,
      candidate_id: 0,
      status: 'Something',
    };

    this.candidate_attachment = {
      id: 0,
      candidate_id: 0,
      file_content: '',
      file_name: '',
    };

    this.candidate_history = {
      id: 0,
      candidate_id: 0,
      action: 0,
      performed_date: new Date(),
    };
  }

  ngOnInit() {
    let id = +this.activatedRoute.snapshot.paramMap.get('id');
    if (id) {
      this.loading.show();
      this.candidateService.getCandidate(id).subscribe(
        (candidate) => {
          this.candidate = candidate;
          if (this.candidate.candidate_vacancy) {
            this.candidate_vacancy = this.candidate.candidate_vacancy;
            this.candidateVacancyService
              .getCandidateVacancy(this.candidate.candidate_vacancy.id)
              .subscribe((candidate_vacancy) => {
                this.candidate_vacancy = candidate_vacancy;
              });
          }
          if (this.candidate.candidate_attachments) {
            this.candidateAttachmentService
              .getCandidateAttachment(this.candidate.cv_file_id)
              .subscribe((candidate_attachment) => {
                this.candidate_attachment = candidate_attachment;
              });
          }
          this.loading.hide();
        },
        (error) => {
          this.loading.hide();
        }
      );
    }
    this.vacancyService.getVacancies(0).subscribe((response) => {
      this.vacancies = response.data;
    });
  }

  addResume(event) {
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
        this.candidate.candidate_attachments[0] = this.candidate_attachment;
        break;
      case 2:
        // Delete Current Job Spec Attachment
        this.candidate.candidate_attachments[0].id = 0;
        break;
      case 3:
        // Replace Current Job Spec Attachment
        this.candidate.candidate_attachments[0].candidate_id = 0;
        break;
    }
  }
  onSubmit(form: any) {
    if (this.candidate.id) {
      this.loading.show();
      this.candidateService
        .updateCandidate(this.candidate, this.candidate.id)
        .subscribe(
          (candidate) => {
            this.candidate = candidate;
            this.candidate_vacancy.candidate_id = this.candidate.id;
            this.candidate_vacancy.applied_date = this.candidate.date_of_application;
            if (this.candidate_vacancy.id) {
              this.candidateVacancyService
                .updateCandidateVacancy(
                  this.candidate_vacancy,
                  this.candidate_vacancy.id
                )
                .subscribe((candidate_vacancy) => {
                  this.candidate_vacancy = candidate_vacancy;
                });
            } else {
              this.candidateVacancyService
                .createJobCandidateVacancy(this.candidate_vacancy)
                .subscribe((candidate_vacancy) => {
                  this.candidate_vacancy = candidate_vacancy;
                  this.candidate_history.id = 0;
                  this.candidate_history.action = 1;
                  this.candidate_history.vacancy_id = this.candidate_vacancy.vacancy_id;
                  this.candidateHistoryService
                    .createCandidateHistory(this.candidate_history)
                    .subscribe((candidate_history) => {
                      this.candidate_history = candidate_history;
                    });
                });
            }
            if (this.attachment) {
              const formData: FormData = new FormData();
              formData.append('candidate_id', this.candidate.id.toString());
              formData.append('file_content', this.attachment);
              if (this.candidate_attachment.id) {
                this.candidateAttachmentService
                  .updateCandidateAttachment(
                    formData,
                    this.candidate_attachment.id
                  )
                  .subscribe((candidate_attachment) => {
                    this.candidate_attachment = candidate_attachment;
                    this.toast.sendMessage(
                      'Job Candidate Attachment saved successfully',
                      'info'
                    );
                  });
              } else {
                this.candidateAttachmentService
                  .createCandidateAttachment(formData)
                  .subscribe((candidate_attachment) => {
                    this.candidate_attachment = candidate_attachment;
                    this.candidate.cv_file_id = this.candidate_attachment.id;
                    this.candidateService
                      .updateCandidate(this.candidate, this.candidate.id)
                      .subscribe((candidate) => {
                        this.candidate = candidate;
                      });
                    this.toast.sendMessage(
                      'Job Candidate Attachment created successfully',
                      'success'
                    );
                  });
              }
            } else {
              this.candidateAttachmentService
                .deleteCandidateAttachment(this.candidate_attachment.id)
                .subscribe((response) => {
                  this.toast.sendMessage(
                    'Job Candidate Attachment delete successfully',
                    'info'
                  );
                });
            }
            this.toast.sendMessage(
              'Candidate has been saved successfully',
              'info'
            );
            this.alert.info(
              'Job Candidate',
              'Candidate has been saved successfully'
            );
            this.loading.hide();
          },
          (error) => {
            this.loading.hide();
          }
        );
    } else {
      this.loading.show();
      this.candidateService.createJobCandidate(this.candidate).subscribe(
        (candidate) => {
          this.candidate = candidate;
          this.candidate_history.candidate_id = candidate.id;
          this.candidate_history.id = 0;
          this.candidate_history.action = 1;
          this.candidateHistoryService
            .createCandidateHistory(this.candidate_history)
            .subscribe((candidate_history) => {
              this.candidate_history = candidate_history;
            });
          this.candidate_vacancy.candidate_id = this.candidate.id;
          this.candidate_vacancy.applied_date = this.candidate.date_of_application;
          this.candidateVacancyService
            .createJobCandidateVacancy(this.candidate_vacancy)
            .subscribe((candidate_vacancy) => {
              this.candidate_vacancy = candidate_vacancy;
              this.candidate_history.action = 1;
              this.candidate_history.vacancy_id = this.candidate_vacancy.vacancy_id;
              this.candidateHistoryService
                .createCandidateHistory(this.candidate_history)
                .subscribe((candidate_history) => {
                  this.candidate_history = candidate_history;
                });
            });
          if (this.attachment) {
            const formData: FormData = new FormData();
            formData.append('candidate_id', this.candidate.id.toString());
            formData.append('file_content', this.attachment);

            this.candidateAttachmentService
              .createCandidateAttachment(formData)
              .subscribe((candidate_attachment) => {
                this.candidate_attachment = candidate_attachment;
                this.candidate.cv_file_id = this.candidate_attachment.id;
                this.candidateService
                  .updateCandidate(this.candidate, this.candidate.id)
                  .subscribe((candidate) => {
                    this.candidate = candidate;
                  });
                this.toast.sendMessage(
                  'Job Candidate Attachment created successfully',
                  'success'
                );
              });
          }
          this.toast.sendMessage(
            'Candidate has been created successfully',
            'success'
          );
          this.alert.success(
            'Job Candidate',
            'Candidate has been created successfully'
          );
          this._router.navigateByUrl(
            '/recruitment/candidates/edit/' + this.candidate.id
          );
          this.loading.hide();
        },
        (error) => {
          this.toast.sendMessage('error has occured', 'danger');
          this.loading.hide();
        }
      );
    }
  }
}
