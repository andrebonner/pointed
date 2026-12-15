import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  public showMobileMenu = false;
  isLoggedIn = false;

  constructor(private authService: AuthService, private _router: Router) {}

  ngOnInit() {
    let user = this.authService.getUser();
    this.isLoggedIn = user ? true : false;
  }

  toggleMobileMenu() {
    this.showMobileMenu = !this.showMobileMenu;
    console.log(this.showMobileMenu);
  }

  logout() {
    this.authService.logout();
    this._router.navigateByUrl('/login');
  }
}
