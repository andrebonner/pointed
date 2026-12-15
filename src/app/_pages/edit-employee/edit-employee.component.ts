import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmpPicture } from 'src/app/models/emp-picture';
import { Employee } from 'src/app/models/employee';
import { Nationality } from 'src/app/models/nationality';
import { AuthService } from 'src/app/services/auth.service';
import { EmpPictureService } from 'src/app/services/emp-picture.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ModalDialogService } from 'src/app/services/modal-dialog.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-edit-employee',
  templateUrl: './edit-employee.component.html',
  styleUrls: ['./edit-employee.component.scss'],
})
export class EditEmployeeComponent implements OnInit, OnDestroy {
  public show_form: boolean;
  public employee: Employee;
  public empPicture: EmpPicture;
  public nationalities: Nationality[];
  public image: File;
  public base_url: string;
  public id: number;

  constructor(
    private _router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private employeeService: EmployeeService,
    private empPictureService: EmpPictureService,
    private loading: LoaderService,
    private modalDialog: ModalDialogService,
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
    this.base_url = '/employees/edit/' + this.id;
  }
  ngOnDestroy(): void {}

  ngOnInit() {
    this.id = 0;
    if (this._router.url.indexOf('/profile') > -1) {
      let user = this.authService.getUser();
      this.id = +user.emp_number;
      this.base_url = '/profile/';
    }
    this.id =
      this.id > 0 ? this.id : +this.activatedRoute.snapshot.paramMap.get('id');
    if (this.id) {
      this.loading.show();
      console.time('fetching employee');
      this.employeeService.getEmployee(this.id).subscribe(
        (employee) => {
          this.employee = employee;
          this.employeeService.setCurEmployee(employee);
          if (employee.emp_picture) {
            this.empPictureService.getEmpPicture(this.id).subscribe(
              (empPicture) => {
                this.empPicture = empPicture;
              },
              (error) => {}
            );
          }
          console.timeEnd('fetching employee');
          this.loading.hide();
        },
        (error) => {
          this.toast.sendMessage('Error has occurred', 'danger');
          this.loading.hide();
        }
      );
    }
  }
  showForm() {
    this.show_form = true;
  }
  addPhoto(event) {
    // called each time file input changes
    if (event.target.files && event.target.files[0]) {
      var reader = new FileReader();

      reader.readAsDataURL(event.target.files[0]); // read file as data url
      this.image = <File>event.target.files[0];
      reader.onload = (event) => {
        // called once readAsDataURL is completed
        this.empPicture.epic_picture = event.target.result.toString();
        this.onSubmit();
      };
    }
  }
  changePhoto() {
    // change the employee photo
    let element: HTMLElement = document.getElementById(
      'emp_picture'
    ) as HTMLElement;

    element.click();
  }
  onSubmit() {
    this.modalDialog.open('confirm', {
      title: 'Upload Employee Photo',
      text: 'Are you sure you want to upload employee photo?',
      ok_button: 'Upload',
      ok_button_func: () => {
        this.loading.show();

        if (this.image) {
          const formData: FormData = new FormData();
          formData.append('emp_number', this.employee.emp_number.toString());
          formData.append('emp_picture', this.image);

          this.empPictureService
            .saveEmpPicture(formData)
            .subscribe((empPicture) => {
              this.empPicture = empPicture;
              this.toast.sendMessage('Photo was saved successfully!', 'info');
              this.loading.hide();
              this.modalDialog.close('confirm');
            });
        }
      },
      cancel_button: 'Cancel',
      type: 'info',
    });
  }
}
