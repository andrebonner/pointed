import { Injectable } from '@angular/core';
import { Modal } from '../models/modal';

@Injectable({
  providedIn: 'root',
})
export class ModalDialogService {
  private modal_dialogs: Modal[];

  constructor() {
    this.modal_dialogs = [];
  }

  add(modal: any) {
    // add modal to array of active modals
    this.modal_dialogs.push(modal);
  }

  remove(id: string) {
    // remove modal from array of active modals
    this.modal_dialogs = this.modal_dialogs.filter((x) => x.id !== id);
  }

  open(id: string, data?: any) {
    // open modal specified by id
    const modal = this.modal_dialogs.find((x) => x.id === id);
    if (data) {
      modal.title = data.title;
      modal.body = data.body;
      modal.text = data.text;
      modal.type = data.type;
      modal.ok_button = data.ok_button;
      if (data.ok_button_func instanceof Function) {
        modal.ok_button_func = () => data.ok_button_func();
      } else {
        modal.ok_button_func = () => {
          modal.close();
        };
      }
      modal.cancel_button = data.cancel_button;
    }
    modal.open();
  }

  close(id: string) {
    // close modal specified by id
    const modal = this.modal_dialogs.find((x) => x.id === id);
    modal.close();
  }
}
