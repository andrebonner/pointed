import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { JobCandidate } from 'src/app/models/job-candidate';
import { JobCandidateService } from 'src/app/services/job-candidate.service';
import { LoaderService } from 'src/app/services/loader.service';

@Component({
  selector: 'app-candidates',
  templateUrl: './candidates.component.html',
  styleUrls: ['./candidates.component.scss'],
})
export class CandidatesComponent implements OnInit {
  public candidates: JobCandidate;
  public records: any;

  constructor(
    private candidateService: JobCandidateService,
    private loading: LoaderService
  ) {}

  ngOnInit() {
    this.getRecords(1);
  }
  getRecords(val) {
    this.loading.show();
    this.candidateService.getCandidates(val).subscribe(
      (response) => {
        this.candidates = response.data;
        this.records = response;
        this.loading.hide();
      },
      (error) => {
        this.loading.hide();
      }
    );
  }
}
