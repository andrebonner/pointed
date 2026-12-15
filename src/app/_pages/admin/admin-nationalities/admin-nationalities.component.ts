import { Component, OnInit } from '@angular/core';
import { Nationality } from 'src/app/models/nationality';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { LoaderService } from 'src/app/services/loader.service';
import { NationalityService } from 'src/app/services/nationality.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-admin-nationalities',
  templateUrl: './admin-nationalities.component.html',
  styleUrls: ['./admin-nationalities.component.scss'],
})
export class AdminNationalitiesComponent implements OnInit {
  public nationalities: Nationality[];
  public _nationality: Nationality;
  public show_form: boolean;
  public records: any;

  constructor(
    private nationalityService: NationalityService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService
  ) {
    this.show_form = false;
    this._nationality = {
      id: 0,
      name: '',
    };
  }

  ngOnInit() {
    this.getRecords(1);
  }
  addNationality() {
    this.show_form = true;
    this._nationality = { id: 0, name: '' };
  }

  editNationality(nationality: Nationality) {
    this.show_form = true;
    this._nationality = nationality;
  }

  getRecords(val: number) {
    this.loading.show();
    this.nationalityService.getNationalities(val).subscribe((response) => {
      this.nationalities = response.data;
      this.records = response;
      this.loading.hide();
    });
  }
  onSubmit(form: any) {
    if (this._nationality.id) {
      this.loading.show();
      this.nationalityService
        .updateNationality(this._nationality, this._nationality.id)
        .subscribe((_nationality) => {
          const id = this.nationalities.findIndex((x) => {
            return x.id == this._nationality.id;
          });
          this.nationalities[id] = _nationality;
          this.toast.sendMessage('Nationality saved successfully', 'info');
          this.alert.info('Nationality', 'Nationality saved successfully');
          this.show_form = false;
          this.loading.hide();
        });
    } else {
      this.loading.show();
      this.nationalityService
        .createNationality(this._nationality)
        .subscribe((_nationality) => {
          this._nationality = _nationality;
          this.nationalities.push(_nationality);
          this.toast.sendMessage('Nationality created successfully', 'success');
          this.alert.success('Nationality', 'Nationality created successfully');
          this.show_form = false;
          this.loading.hide();
        });
    }
  }
}
