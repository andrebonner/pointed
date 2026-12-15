import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Message } from 'src/app/models/message';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-toast-messages',
  templateUrl: './toast-messages.component.html',
  styleUrls: ['./toast-messages.component.scss'],
})
export class ToastMessagesComponent implements OnInit {
  messages$: Observable<any>;

  constructor(private toast: ToastService) {}

  ngOnInit() {
    this.messages$ = this.toast.getMessages();
  }

  dismiss(itemKey) {
    this.toast.dismissMessage(itemKey);
  }
}
