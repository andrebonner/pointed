import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { AuthService } from 'src/app/services/auth.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  constructor(
    private _router: Router,
    private toast: ToastService,
    private loading: LoaderService,
    public authService: AuthService
  ) {}

  ngOnInit() {
    if (this.authService.isLoggedIn) {
      this._router.navigateByUrl('/dashboard');
    }
  }

  isDisabled(formObj) {
    return (
      formObj.controls.password?.invalid || formObj.controls.email?.invalid
    );
  }
  onSubmit(form: any) {
    this.loading.show();
    this.authService.login(form).subscribe(
      (response) => {
        if (response.token) {
          window.localStorage.setItem('token', response.token);
          window.sessionStorage.setItem('user', response.user);

          this.toast.sendMessage('Logged in successfully', 'success');
          this.loading.hide();
          this._router.navigateByUrl('/dashboard');
        }
      },
      (error) => {
        this.toast.sendMessage('Login failed!', 'danger');
        this.loading.hide();
      }
    );
  }
}
