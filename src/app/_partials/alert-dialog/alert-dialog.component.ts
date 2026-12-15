import { Component, ElementRef, Input, OnInit } from '@angular/core';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';

@Component({
  selector: 'app-alert-dialog',
  templateUrl: './alert-dialog.component.html',
  styleUrls: ['./alert-dialog.component.scss'],
})
export class AlertDialogComponent implements OnInit {
  @Input() id: string;
  private element: any;
  title: string;
  text: string;
  body: string;
  type: string;
  ok_button: string;
  ok_button_func: Function;
  cancel_button: string;
  show_alert_dialog: boolean;

  constructor(
    private modalService: AlertDialogService,
    private el: ElementRef
  ) {
    this.element = el.nativeElement;
  }

  ngOnInit(): void {
    // ensure id attribute exists
    if (!this.id) {
      console.error('modal dialog must have an id');
      return;
    }

    // move element to bottom of page (just before </body>) so it can be displayed above everything else
    document.body.appendChild(this.element);

    // close modal on background click
    this.element.addEventListener('click', (el) => {
      if (el.target.className === 'app-alert-dialog') {
        this.close();
      }
    });

    // add self (this modal instance) to the modal service so it's accessible from controllers
    this.modalService.add(this);
  }

  // remove self from modal service when component is destroyed
  ngOnDestroy(): void {
    this.modalService.remove(this.id);
    this.element.remove();
  }

  // open modal
  open(): void {
    this.show_alert_dialog = true;
    //document.body.classList.add('app-modal-open');
  }

  // close modal
  close(): void {
    this.show_alert_dialog = false;
    //document.body.classList.remove('app-modal-close');
  }
}
