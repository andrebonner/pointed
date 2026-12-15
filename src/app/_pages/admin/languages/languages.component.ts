import { Component, OnInit } from '@angular/core';
import { Language } from 'src/app/models/language';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { LanguageService } from 'src/app/services/language.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-languages',
  templateUrl: './languages.component.html',
  styleUrls: ['./languages.component.scss'],
})
export class LanguagesComponent implements OnInit {
  public languages: Language[];
  public _language: Language;
  public show_form: boolean;
  public records: any;

  constructor(
    private languageService: LanguageService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService
  ) {
    this._language = {
      id: 0,
      name: '',
    };
  }

  ngOnInit() {
    this.getRecords(1);
  }

  getRecords(val: number) {
    this.loading.show();
    this.languageService.getLanguages(val).subscribe((response) => {
      this.languages = response.data;
      this.records = response;
      this.loading.hide();
    });
  }

  addLanguage() {
    this.show_form = true;
  }
  editLanguage(_language) {
    this.show_form = true;
    this._language = _language;
  }
  onSubmit(form: any) {
    if (this._language.id) {
      this.loading.show();
      this.languageService
        .updateLanguage(this._language, this._language.id)
        .subscribe((_language) => {
          this._language = _language;
          this.toast.sendMessage('Language saved successfully', 'info');
          this.alert.info('Languages', 'Language saved successfully');
          this.loading.hide();
        });
    } else {
      this.loading.show();
      this.languageService
        .createLanguage(this._language)
        .subscribe((_language) => {
          this._language = _language;
          this.toast.sendMessage('Language created successfully', 'success');
          this.alert.success('Languages', 'Language created successfully');
          this.show_form = false;
          this.loading.hide();
        });
    }
  }
}
