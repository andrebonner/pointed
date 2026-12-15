import { Injectable } from '@angular/core';
import { Modal } from '../models/modal';

@Injectable({
  providedIn: 'root',
})
export class AlertDialogService {
  private modals: Modal[];

  constructor() {
    this.modals = [];
  }

  add(modal: any) {
    // add modal to array of active modals
    this.modals.push(modal);
  }

  remove(id: string) {
    // remove modal from array of active modals
    this.modals = this.modals.filter((x) => x.id !== id);
  }

  open(id: string, data?: any) {
    // open modal specified by id
    const modal = this.modals.find((x) => x.id === id);
    if (data) {
      modal.title = data.title;
      modal.body = data.body;
      modal.text = data.text;
      modal.type = data.type;
      modal.ok_button = data.ok_button;
      if (data.ok_button_func instanceof Function) {
        modal.ok_button_func = data.ok_button_func;
      } else {
        modal.ok_button_func = () => {
          modal.close();
        };
      }
    }
    modal.open();
  }

  close(id: string) {
    // close modal specified by id
    const modal = this.modals.find((x) => x.id === id);
    modal.close();
  }

  success(
    title: string,
    text: string,
    ok_button?: string,
    ok_button_func?: Function
  ) {
    this.open('notification', {
      type: 'success',
      title: title,
      text: text,
      ok_button: ok_button || 'OK',
      ok_button_func: ok_button_func,
    });
  }

  info(
    title: string,
    text: string,
    ok_button?: string,
    ok_button_func?: Function
  ) {
    this.open('notification', {
      type: 'info',
      title: title,
      text: text,
      ok_button: ok_button || 'OK',
      ok_button_func: ok_button_func,
    });
  }

  danger(
    title: string,
    text: string,
    ok_button?: string,
    ok_button_func?: Function
  ) {
    this.open('notification', {
      type: 'danger',
      title: title,
      text: text,
      ok_button: ok_button || 'OK',
      ok_button_func: ok_button_func,
    });
  }
}
