import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { EmpAttachment } from 'src/app/models/emp-attachment';
import { EmpContractExtend } from 'src/app/models/emp-contract-extend';
import { EmpLocation } from 'src/app/models/emp-location';
import { EmpTermination } from 'src/app/models/emp-termination';
import { Employee } from 'src/app/models/employee';
import { EmploymentStatus } from 'src/app/models/employment-status';
import { JobCategory } from 'src/app/models/job-category';
import { JobTitle } from 'src/app/models/job-title';
import { Subunit } from 'src/app/models/subunit';
import { TerminationReason } from 'src/app/models/termination-reason';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { AuthService } from 'src/app/services/auth.service';
import { EmpContractExtendService } from 'src/app/services/emp-contract-extend.service';
import { EmpLocationService } from 'src/app/services/emp-location.service';
import { EmpTerminationService } from 'src/app/services/emp-termination.service';
import { EmployeeStatusService } from 'src/app/services/employee-status.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { JobCategoryService } from 'src/app/services/job-category.service';
import { JobTitleService } from 'src/app/services/job-title.service';
import { LoaderService } from 'src/app/services/loader.service';
import { LocationService } from 'src/app/services/location.service';
import { ModalService } from 'src/app/services/modal.service';
import { SubunitService } from 'src/app/services/subunit.service';
import { TerminationReasonService } from 'src/app/services/termination-reason.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-job',
  templateUrl: './job.component.html',
  styleUrls: ['./job.component.scss'],
})
export class JobComponent implements OnInit {
  public job: Employee;
  public contract: EmpContractExtend;
  public emp_attachment: EmpAttachment;
  public emp_location: EmpLocation;
  public job_titles: JobTitle[];
  public job_categories: JobCategory[];
  public employment_status: EmploymentStatus[];
  public subunits: Subunit[];
  public locations: Location[];
  public _termination: EmpTermination;
  public termination_reasons: TerminationReason[];

  constructor(
    private _router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private employeeService: EmployeeService,
    private empLocationService: EmpLocationService,
    private empTerminationService: EmpTerminationService,
    private contractExtendService: EmpContractExtendService,
    private jobTitleService: JobTitleService,
    private jobCategoryService: JobCategoryService,
    private employmentStatusService: EmployeeStatusService,
    private locationService: LocationService,
    private subunitService: SubunitService,
    private terminationReasonService: TerminationReasonService,
    private modal: ModalService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService
  ) {
    this.job = {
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
    this.contract = {
      id: 0,
      emp_number: 0,
      econ_extend_id: 0,
    };
    this.emp_location = {
      id: 0,
      emp_number: 0,
      location_id: 0,
    };
    this.emp_attachment = {
      emp_number: 0,
      eattach_attachment: '',
      eattach_filename: '',
      eattach_id: 0,
      attached_by: 0,
      attached_by_name: '',
      attached_time: 0,
    };
    this._termination = {
      id: 0,
      emp_number: 0,
      termination_date: new Date(),
    };
  }

  ngOnInit() {
    if (this._router.url == '/profile') {
      let user = this.authService.getUser();
      this.job = user.employee;
    }
    this.jobTitleService.getJobTitles(0).subscribe((job_titles) => {
      this.job_titles = job_titles;
    });
    this.jobCategoryService.getJobCategories(0).subscribe((job_categories) => {
      this.job_categories = job_categories;
    });
    this.employmentStatusService
      .getEmploymentStatuses(0)
      .subscribe((employment_status) => {
        this.employment_status = employment_status;
      });
    this.locationService.getLocations(0).subscribe((locations) => {
      this.locations = locations;
    });
    this.subunitService.getSubunits(0).subscribe((subunits) => {
      this.subunits = subunits;
    });
    this.terminationReasonService
      .getTerminationReasons(0)
      .subscribe((termination_reasons) => {
        this.termination_reasons = termination_reasons;
      });
  }

  ngAfterContentChecked() {
    if (this.employeeService.employee && !this.job.emp_number) {
      this.employeeService.getCurEmployee().subscribe((employee) => {
        this.job = employee;
        // get contract details for employee
        if (employee.emp_contract_extend)
          this.contract = employee.emp_contract_extend;
        // get location for employee
        if (employee.emp_location) this.emp_location = employee.emp_location;
        // get attachment for employee contract
        this.emp_attachment = employee.emp_attachments.find(
          (attachment) => attachment.screen === 'contract'
        );
      });
    }
  }

  doCheckCurrent(value: number) {
    switch (value) {
      case 1:
        // Keep Current Job Spec Attachment

        break;
      case 2:
        // Delete Current Job Spec Attachment

        break;
      case 3:
        // Replace Current Job Spec Attachment

        break;
    }
  }

  showTerminate() {
    this.modal.open('terminate_employment');
  }
  closeTerminate() {
    this.modal.close('terminate_employment');
  }

  onTerminateSubmit(form: any) {
    this.loading.show();
    // call terminate method on terminate service
    this.empTerminationService
      .createEmpTermination(this._termination)
      .subscribe((termination) => {
        this._termination = termination;
        this.loading.hide();
      });
  }

  onSubmit(form: any) {
    this.loading.show();
    this.employeeService
      .updateEmployee(this.job, this.job.emp_number)
      .subscribe((job) => {
        this.job = job;

        // save or update location
        if (
          this.emp_location.id &&
          this.emp_location.location_id !== this.job.emp_location.location_id
        ) {
          this.loading.show();
          // call update location service method
          this.empLocationService
            .updateEmpLocation(this.emp_location, this.emp_location.id)
            .subscribe((emp_location) => {
              this.emp_location = emp_location;
              this.loading.hide();
            });
        } else {
          this.loading.show();
          this.emp_location.emp_number = job.emp_number;
          // call create location service method
          this.empLocationService
            .createEmpLocation(this.emp_location)
            .subscribe((emp_location) => {
              this.emp_location = emp_location;
              this.loading.hide();
            });
        }

        // save or update contract details
        if (this.contract.id) {
          this.loading.show();
          // call contract extend service to update
          this.contractExtendService
            .updateEmpContractExtend(this.contract, this.contract.id)
            .subscribe((contract) => {
              this.contract = contract;
              this.loading.hide();
            });
        } else {
          this.loading.show();
          this.contract.emp_number = job.emp_number;
          // call contract extend service to create
          this.contractExtendService
            .createEmpContractExtend(this.contract)
            .subscribe((contract) => {
              this.contract = contract;
              this.loading.hide();
            });
        }

        this.toast.sendMessage(
          'Employee Job Details saved successfully!',
          'info'
        );
        this.alert.info('Employee', 'Employee Job Details saved successfully!');
        if (this._router.url == '/profile') {
          this.authService.checkLogin().subscribe((res) => {
            if (res.success) {
              this.authService.setUser(res.user);
            }
          });
        }
        this.loading.hide();
      });
  }
}
