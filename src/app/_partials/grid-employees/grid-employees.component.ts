import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from 'src/app/models/employee';
import { ModalDialogService } from 'src/app/services/modal-dialog.service';

@Component({
  selector: 'app-grid-employees',
  templateUrl: './grid-employees.component.html',
  styleUrls: ['./grid-employees.component.scss'],
})
export class GridEmployeesComponent implements OnInit {
  @Input() show: boolean;
  @Input() employees: Employee[];

  constructor(
    private modalDialog: ModalDialogService,
    private _router: Router
  ) {
    this.show = false;
  }

  ngOnInit() {}

  goToEmployee(id: number) {
    this._router.navigateByUrl('/employees/edit/' + id);
  }

  terminateEmployee(id: number) {
    this.modalDialog.open('confirm', {
      title: 'Terminate employee',
      text: `Are you sure you want to terminate employee account? All of the
                data will be permanently removed. This action cannot be undone.`,
      ok_button: 'Terminate',
      ok_button_func: (event) => {
        // terminate the employee
      },
      cancel_button: 'Cancel',
      type: 'danger',
    });
  }
}
