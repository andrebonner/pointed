import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/models/user';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-app-layout',
  templateUrl: './app-layout.component.html',
  styleUrls: ['./app-layout.component.scss'],
})
export class AppLayoutComponent implements OnInit {
  public popup: string;
  public mobileMenu: boolean;
  public sidebarMenu: boolean;
  user: User;
  initials: string;

  constructor(private authService: AuthService, private _router: Router) {
    this.popup = 'hidden';
    this.mobileMenu = false;
    this.sidebarMenu = true;
  }

  ngOnInit() {
    this.user = this.authService.getUser();
    this.getUserIntials();
  }

  show() {
    this.popup = 'transition ease-out duration-100';
  }

  hide() {
    this.popup = 'transition ease-in duration-75 hidden';
  }

  toggleMenu() {
    this.mobileMenu = !this.mobileMenu;
  }

  toggleSideBar() {
    this.sidebarMenu = !this.sidebarMenu;
  }

  getUserIntials() {
    let first = this.user.employee.emp_firstname.charAt(0);
    let last = this.user.employee.emp_lastname.charAt(0);
    this.initials = `${first}${last}`;
  }

  userHasRole(roles: any) {
    return roles.indexOf(this.user.user_role.name) !== -1;
  }

  logout() {
    this.authService.logout();
    this._router.navigateByUrl('/login');
  }
}
