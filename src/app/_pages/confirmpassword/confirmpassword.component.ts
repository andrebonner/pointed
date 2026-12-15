import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from 'src/app/models/user';
import { ForgotPasswordService } from 'src/app/services/forgot-password.service';

@Component({
  selector: 'app-confirmpassword',
  templateUrl: './confirmpassword.component.html',
  styleUrls: ['./confirmpassword.component.scss'],
})
export class ConfirmpasswordComponent implements OnInit {
  public user: User;
  public token: string;
  constructor(
    private _router: Router,
    private activatedRoute: ActivatedRoute,
    private forgotPasswordService: ForgotPasswordService
  ) {}

  ngOnInit() {
    this.token = this.activatedRoute.snapshot.paramMap.get('token');
    let email = this.activatedRoute.snapshot.paramMap.get('email');
    this.forgotPasswordService.getUser(this.token, email).subscribe((user) => {
      this.user = user;
    });
  }

  onSubmit(form: any) {
    this.forgotPasswordService.resetPassword(form).subscribe((response) => {
      if (response.success) {
        this._router.navigateByUrl('/login');
      }
    });
  }
}
