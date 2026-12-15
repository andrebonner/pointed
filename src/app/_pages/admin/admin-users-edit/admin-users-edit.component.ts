import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from 'src/app/models/employee';
import { User } from 'src/app/models/user';
import { UserRole } from 'src/app/models/user-role';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ToastService } from 'src/app/services/toast.service';
import { UserRoleService } from 'src/app/services/user-role.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-admin-users-edit',
  templateUrl: './admin-users-edit.component.html',
  styleUrls: ['./admin-users-edit.component.scss'],
})
export class AdminUsersEditComponent implements OnInit {
  public user: User;
  public roles: UserRole[];
  public empResults: Employee[];
  public show_form: boolean;
  public emp_full_name: string;

  constructor(
    private userService: UserService,
    private userRoleService: UserRoleService,
    private employeeService: EmployeeService,
    private loading: LoaderService,
    private toast: ToastService,
    private alert: AlertDialogService,
    private activatedRoute: ActivatedRoute,
    private _router: Router
  ) {
    this.user = {
      id: 0,
      user_role_id: 0,
      emp_number: 0,
      email: '',
      status: 0,
    };
  }

  ngOnInit() {
    let id = +this.activatedRoute.snapshot.paramMap.get('id');
    if (id > 0) {
      this.loading.show();
      this.userService.getUser(id).subscribe((user) => {
        this.user = user;
        this.emp_full_name = user.employee.emp_full_name;
        this.loading.hide();
      });
    } else {
      this.show_form = true;
    }

    this.userRoleService.getUserRoles(0).subscribe((roles) => {
      this.roles = roles;
    });
  }

  toggleForm() {
    this.show_form = !this.show_form;
  }

  searchEmployee(search: string) {
    if (this.user.id) return;
    // search employee listing
    let arrSearch = search.split(' ');
    let arrKeys = ['emp_firstname', 'emp_middle_name', 'emp_lastname'];
    let s = {};

    for (var i = 0; i < arrSearch.length; i++) {
      s[arrKeys[i]] = arrSearch[i];
    }

    this.employeeService.searchEmployees(s).subscribe((response) => {
      if (response.total > 0) {
        this.empResults = response.data;
      } else {
        this.toast.sendMessage('No data returned', 'danger');
      }
    });
  }

  selectEmployee(emp: Employee) {
    this.user.emp_number = emp.emp_number;
    this.emp_full_name = emp.emp_full_name;
    this.empResults = [];
  }
  onSubmit(form: any) {
    if (this.user.id > 0) {
      this.loading.show();
      this.userService.updateUser(this.user, this.user.id).subscribe(
        (user) => {
          this.user = user;
          this.toast.sendMessage('User saved successfully', 'info');
          this.alert.info('Users', 'User saved successfully');
          this.loading.hide();
        },
        (error) => {
          this.loading.hide();
        }
      );
    } else {
      this.loading.show();
      this.userService.createUser(this.user).subscribe(
        (user) => {
          this.user = user;
          this.toast.sendMessage('User created successfully', 'success');
          this.alert.success('User', 'User created successfully');
          this._router.navigateByUrl('/admin/users/edit/' + this.user.id);
          this.loading.hide();
        },
        (error) => {
          this.loading.hide();
        }
      );
    }
  }
}
