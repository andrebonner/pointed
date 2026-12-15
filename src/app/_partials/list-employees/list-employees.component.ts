import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from 'src/app/models/employee';
import { ModalDialogService } from 'src/app/services/modal-dialog.service';

@Component({
  selector: 'app-list-employees',
  templateUrl: './list-employees.component.html',
  styleUrls: ['./list-employees.component.scss'],
})
export class ListEmployeesComponent implements OnInit {
  @Input() show: boolean;
  @Input() employees: Employee[];

  constructor(
    private modalDialog: ModalDialogService,
    private _router: Router
  ) {
    this.show = false;
  }

  ngOnInit() {}

  editEmployee(id: number) {
    this._router.navigateByUrl('/employees/edit/' + id);
  }

  terminateEmployee(id: number) {
    this.modalDialog.open('confirm', {
      title: 'Terminate employee',
      text: `Are you sure you want to terminate employee account? All of the
                data will be permanently removed. This action cannot be undone.`,
      ok_button: 'Terminate',
      ok_button_func: (event) => {
        // terminate this employee
      },
      cancel_button: 'Cancel',
      type: 'danger',
    });
  }
}
