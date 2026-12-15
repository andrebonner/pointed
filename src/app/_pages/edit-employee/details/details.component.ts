import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmpPicture } from 'src/app/models/emp-picture';
import { Employee } from 'src/app/models/employee';
import { Nationality } from 'src/app/models/nationality';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { AuthService } from 'src/app/services/auth.service';
import { EmpPictureService } from 'src/app/services/emp-picture.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { LoaderService } from 'src/app/services/loader.service';
import { NationalityService } from 'src/app/services/nationality.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss'],
})
export class DetailsComponent implements OnInit {
  public show_form: boolean;
  public employee: Employee;
  public empPicture: EmpPicture;
  public nationalities: Nationality[];
  public image: File;
  public id: number;

  constructor(
    private _router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private employeeService: EmployeeService,
    private empPictureService: EmpPictureService,
    private nationalityService: NationalityService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService
  ) {
    this.employee = {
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

    this.empPicture = {
      emp_number: 0,
      epic_picture: '',
      epic_filename: '',
    };
  }

  ngOnInit() {
    this.id = 0;
    // if (this._router.url == '/profile') {
    //   let user = this.authService.getUser();
    //   this.employee = user.employee;
    // }
    this.nationalityService.getNationalities(0).subscribe((nationalities) => {
      this.nationalities = nationalities;
    });
  }

  // ngAfterViewChecked() { }
  // ngAfterViewInit() { }
  // ngAfterContentInit() { }

  ngAfterContentChecked() {
    if (this.employeeService.employee && !this.employee.emp_number) {
      this.employeeService.getCurEmployee().subscribe((employee) => {
        this.employee = employee;
        this.id = employee.emp_number;
      });
    }
  }

  onSubmit(form: any) {
    this.loading.show();
    this.employeeService
      .updateEmployee(this.employee, this.employee.emp_number)
      .subscribe((employee) => {
        this.employee = employee;

        this.toast.sendMessage('Employee saved successfully!', 'info');
        this.alert.info('Employee', 'Employee saved successfully!');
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
