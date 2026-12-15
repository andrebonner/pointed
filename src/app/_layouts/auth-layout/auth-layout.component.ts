import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-auth-layout',
  templateUrl: './auth-layout.component.html',
  styleUrls: ['./auth-layout.component.scss'],
})
export class AuthLayoutComponent implements OnInit {
  private bg: string[];
  public image: string;


  constructor() {
    this.bg = [
      '/assets/images/bg/photo-1451187580459-43490279c0fa.jpg',
      '/assets/images/bg/photo-1419242902214-272b3f66ee7a.jpg',
      '/assets/images/bg/photo-1484589065579-248aad0d8b13.jpg',
      '/assets/images/bg/photo-1505506874110-6a7a69069a08.jpg',
    ];
  }

  ngOnInit() {
    // get a random image each time
    let num = Math.floor(Math.random() * (this.bg.length - 1));
    this.image = this.bg[num];

  }
 
}
