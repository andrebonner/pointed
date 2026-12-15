import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/models/user';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ToastService } from 'src/app/services/toast.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-admin-users',
  templateUrl: './admin-users.component.html',
  styleUrls: ['./admin-users.component.scss'],
})
export class AdminUsersComponent implements OnInit {
  public users: User[];
  public records: any;

  constructor(
    private userService: UserService,
    private _router: Router,
    private loading: LoaderService,
    private toast: ToastService,
    private alert: AlertDialogService
  ) {}

  ngOnInit() {
    this.getRecords(1);
  }

  editUser(id: number) {
    this._router.navigateByUrl('admin/users/edit/' + id);
  }
  getRecords(val) {
    this.loading.show();
    this.userService.getUsers(val).subscribe((response) => {
      this.users = response.data;
      this.records = response;
      this.loading.hide();
    });
  }
}
