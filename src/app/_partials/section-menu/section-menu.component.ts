import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { User } from 'src/app/models/user';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-section-menu',
  templateUrl: './section-menu.component.html',
  styleUrls: ['./section-menu.component.scss'],
})
export class SectionMenuComponent implements OnInit {
  public user: User;
  public section: string;
  public menu: string;
  constructor(
    private authService: AuthService,
    private _router: Router,
    private activatedRoute: ActivatedRoute
  ) {
    _router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        let url = event.url.split('/');
        this.section = url[1];
      }
    });
  }

  ngOnInit() {
    this.user = this.authService.getUser();
  }

  userHasRole(roles: any) {
    return roles.indexOf(this.user.user_role.name) !== -1;
  }

  show(id: string) {
    this.menu = id;
  }

  hide(id: string) {
    this.menu = '';
  }

  popup(id: string) {
    return this.menu == id ? 'transition ease-out duration-100' : 'hidden';
  }
}
