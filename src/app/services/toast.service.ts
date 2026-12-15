import { Message } from '../models/message';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  messages: Message[];

  constructor() {
    this.messages = [];
  }

  getMessages(): Observable<Message[]> {
    return of(this.messages);
  }

  sendMessage(content, style) {
    const message = new Message(content, style);
    this.messages.push(message);
    window.setTimeout(() => {
      this.clearMessage(message.id);
    }, 1500);
  }
  clearMessage(id: number) {
    const msg_id = this.messages.findIndex((x) => x.id == id);
    this.messages.splice(msg_id, 1);
  }
  dismissMessage(dismissed: boolean) {
    const id = this.messages.findIndex((x) => x.dismissed == dismissed);
    this.messages.splice(id, 1);
  }
}
