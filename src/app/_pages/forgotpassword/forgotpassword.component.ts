import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ForgotPasswordService } from 'src/app/services/forgot-password.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-forgotpassword',
  templateUrl: './forgotpassword.component.html',
  styleUrls: ['./forgotpassword.component.scss'],
})
export class ForgotpasswordComponent implements OnInit {
  constructor(
    private _router: Router,
    private forgotPasswordService: ForgotPasswordService,
    private toast: ToastService
  ) {}

  ngOnInit() {}

  isDisabled(formObj) {
    return formObj.controls.email?.invalid;
  }
  onSubmit(form: any) {
    this.forgotPasswordService.sendEmail(form).subscribe(
      (response) => {
        if (response.success) {
          this.toast.sendMessage('Reset Email sent successfully', 'success');
          this._router.navigateByUrl('/login');
        }
      },
      (error) => {
        this.toast.sendMessage('Failed to send email!', 'error');
      }
    );
  }
}
