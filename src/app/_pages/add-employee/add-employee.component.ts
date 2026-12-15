import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EmpPicture } from 'src/app/models/emp-picture';
import { Employee } from 'src/app/models/employee';
import { User } from 'src/app/models/user';
import { EmpPictureService } from 'src/app/services/emp-picture.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { LoaderService } from 'src/app/services/loader.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.scss'],
})
export class AddEmployeeComponent implements OnInit {
  public show_form: boolean;
  public employee: Employee;
  public image: File;
  public empPicture: EmpPicture;
  public user: User;
  public image_url: string;

  constructor(
    private _router: Router,
    private loading: LoaderService,
    private employeeService: EmployeeService,
    private empPictureService: EmpPictureService,
    private userService: UserService
  ) {
    this.employee = {
      emp_number: 0,
      emp_lastname: '',
      emp_middle_name: '',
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
    this.user = {
      id: 0,
      user_role_id: 0,
      emp_number: 0,
      email: '',
      status: 0,
    };
  }

  ngOnInit() {
    this.show_form = false;
  }

  toggleForm() {
    this.show_form = !this.show_form;
  }

  addPhoto(event) {
    // called each time file input changes
    if (event.target.files && event.target.files[0]) {
      var reader = new FileReader();

      reader.readAsDataURL(event.target.files[0]); // read file as data url
      this.image = <File>event.target.files[0];
      reader.onload = (event) => {
        // called once readAsDataURL is completed
        this.image_url = event.target.result.toString();
      };
    }
  }
  onSubmit(form: any) {
    this.loading.show();
    this.employeeService.createEmployee(this.employee).subscribe((employee) => {
      this.employee = employee;
      if (this.show_form) {
        this.user.emp_number = this.employee.emp_number;
        this.userService.createUser(this.user).subscribe((user) => {
          this.user = user;
        });
      }

      if (this.image) {
        const formData: FormData = new FormData();
        formData.append('emp_number', this.employee.emp_number.toString());
        formData.append('emp_picture', this.image);

        this.empPictureService
          .saveEmpPicture(formData)
          .subscribe((empPicture) => {
            this.empPicture = empPicture;
          });
      }

      this._router.navigateByUrl('/employees/edit/' + this.employee.emp_number);
      this.loading.hide();
    });
  }
}
