import { Component, OnInit } from '@angular/core';
import { Membership } from 'src/app/models/membership';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { LoaderService } from 'src/app/services/loader.service';
import { MembershipService } from 'src/app/services/membership.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-memberships',
  templateUrl: './memberships.component.html',
  styleUrls: ['./memberships.component.scss'],
})
export class MembershipsComponent implements OnInit {
  public memberships: Membership[];
  public _membership: Membership;
  public show_form: boolean;
  public records: any;

  constructor(
    private membershipService: MembershipService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService
  ) {
    this._membership = {
      id: 0,
      name: '',
    };
  }

  ngOnInit() {
    this.getRecords(1);
  }

  getRecords(val: number) {
    this.loading.show();
    this.membershipService.getMemberships(val).subscribe((response) => {
      this.memberships = response.data;
      this.records = response;
      this.loading.hide();
    });
  }

  addMembership() {
    this.show_form = true;
    this._membership = {
      id: 0,
      name: '',
    };
  }
  editMembership(_membership) {
    this.show_form = true;
    this._membership = _membership;
  }

  hideForm() {
    this.show_form = false;
  }
  onSubmit(form: any) {
    if (this._membership.id) {
      this.loading.show();
      this.membershipService
        .updateMembership(this._membership, this._membership.id)
        .subscribe((_membership) => {
          this._membership = _membership;
          this.toast.sendMessage('Membership saved successfully', 'info');
          this.alert.info('Memberships', 'Membership saved successfully');
          this.loading.hide();
        });
    } else {
      this.loading.show();
      this.membershipService
        .createMembership(this._membership)
        .subscribe((_membership) => {
          this._membership = _membership;
          this.toast.sendMessage('Membership created successfully', 'success');
          this.alert.success('Memberships', 'Membership created successfully');
          this.show_form = false;
          this.loading.hide();
        });
    }
  }
}
