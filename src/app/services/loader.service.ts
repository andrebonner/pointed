import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoaderService {
  loader$: any;

  constructor() {}

  add(loader: any) {
    this.loader$ = loader;
  }

  show() {
    this.loader$.show();
  }

  hide() {
    this.loader$.hide();
  }
}
