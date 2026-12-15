import { Component, OnInit } from '@angular/core';
import { License } from 'src/app/models/license';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { LicenseService } from 'src/app/services/license.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-licenses',
  templateUrl: './licenses.component.html',
  styleUrls: ['./licenses.component.scss'],
})
export class LicensesComponent implements OnInit {
  public licenses: License[];
  public _license: License;
  public show_form: boolean;
  public records: any;

  constructor(
    private licenseService: LicenseService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService
  ) {
    this._license = {
      id: 0,
      name: '',
    };
  }

  ngOnInit() {
    this.getRecords(1);
  }

  getRecords(val: number) {
    this.loading.show();
    this.licenseService.getLicenses(val).subscribe((response) => {
      this.licenses = response.data;
      this.records = response;
      this.loading.hide();
    });
  }

  addLicense() {
    this.show_form = true;
    this._license = {
      id: 0,
      name: '',
    };
  }
  editLicense(_license) {
    this.show_form = true;
    this._license = _license;
  }

  hideForm() {
    this.show_form = false;
  }
  onSubmit(form: any) {
    if (this._license.id) {
      this.loading.show();
      this.licenseService
        .updateLicense(this._license, this._license.id)
        .subscribe((_license) => {
          this._license = _license;
          this.toast.sendMessage('License saved successfully', 'info');
          this.alert.info('Licenses', 'License saved successfully');
          this.loading.hide();
        });
    } else {
      this.loading.show();
      this.licenseService.createLicense(this._license).subscribe((_license) => {
        this._license = _license;
        this.toast.sendMessage('License created successfully', 'success');
        this.alert.success('Licenses', 'License created successfully');
        this.show_form = false;
        this.loading.hide();
      });
    }
  }
}
