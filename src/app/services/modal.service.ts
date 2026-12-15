import { Injectable } from '@angular/core';
import { Modal } from '../models/modal';

@Injectable({
  providedIn: 'root',
})
export class ModalService {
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
      modal.cancel_button = data.cancel_button;
    }
    modal.open();
  }

  close(id: string) {
    // close modal specified by id
    const modal = this.modals.find((x) => x.id === id);
    modal.close();
  }
}
