import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { EmpEmergencyContact } from 'src/app/models/emp-emergency-contact';
import { Employee } from 'src/app/models/employee';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { AuthService } from 'src/app/services/auth.service';
import { CountryService } from 'src/app/services/country.service';
import { EmergencyContactService } from 'src/app/services/emergency-contact.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ModalDialogService } from 'src/app/services/modal-dialog.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-emergency-contacts',
  templateUrl: './emergency-contacts.component.html',
  styleUrls: ['./emergency-contacts.component.scss'],
})
export class EmergencyContactsComponent implements OnInit {
  public employee: Employee;
  public emergency_contacts: EmpEmergencyContact[];
  public _emergency_contact: EmpEmergencyContact;
  public id: number;
  public show_form: boolean;

  constructor(
    private _router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private employeeService: EmployeeService,
    private emergencyContactService: EmergencyContactService,
    private countryService: CountryService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService,
    private modalDialog: ModalDialogService
  ) {
    this.employee = {
      emp_number: 0,
      emp_lastname: '',
      employee_id: '',
      emp_firstname: '',
      emp_street1: '',
      emp_zipcode: '',
      city_code: '',
      coun_code: '',
      provin_code: '',
    };
    this._emergency_contact = {
      id: 0,
      emp_number: 0,
      eec_seqno: 0,
      eec_name: '',
      eec_relationship: '',
      eec_home_no: '',
      eec_mobile_no: '',
      eec_office_no: '',
    };
  }

  ngOnInit() {
    if (this._router.url == '/profile') {
      let user = this.authService.getUser();
      this.employee = user.employee;
    }
  }
  ngAfterContentChecked() {
    if (this.employeeService.employee && !this.employee.emp_number) {
      this.employeeService.getCurEmployee().subscribe((employee) => {
        this.employee = employee;
        this.emergency_contacts = employee.emp_emergency_contacts;
      });
    }
  }
  addEmergencyContact() {
    this.show_form = true;
    this._emergency_contact = {
      id: 0,
      emp_number: 0,
      eec_seqno: 0,
      eec_name: '',
      eec_relationship: '',
      eec_home_no: '',
      eec_mobile_no: '',
      eec_office_no: '',
    };
  }
  editEmergencyContact(emergencyContact: EmpEmergencyContact) {
    this.show_form = true;
    this._emergency_contact = emergencyContact;
  }

  deleteEmergencyContact(emergencyContact: EmpEmergencyContact) {
    this.modalDialog.open('confirm', {
      title: 'Delete Emergency Contact',
      text: 'Are you sure you want to delete employee emergency contact?',
      ok_button: 'Delete',
      cancel_button: 'Cancel',
      type: 'danger',
      ok_button_func: () => {
        this.loading.show();
        this.emergencyContactService
          .deleteEmpEmergencyContact(emergencyContact.id)
          .subscribe((res) => {
            this.toast.sendMessage('Contact deleted successfully!', 'success');
            this.modalDialog.close('confirm');
            const id = this.emergency_contacts.findIndex((x) => {
              return x.id === emergencyContact.id;
            });
            this.emergency_contacts.splice(id, 1);
            this.loading.hide();
          });
      },
    });
  }

  hideForm() {
    this.show_form = false;
  }

  onSubmit(form: any) {
    if (this._emergency_contact.id) {
      this.loading.show();
      this.emergencyContactService
        .updateEmpEmergencyContact(
          this._emergency_contact,
          this._emergency_contact.id
        )
        .subscribe((contact) => {
          this._emergency_contact = contact;
          this.loading.hide();
          this.toast.sendMessage(
            'Emergency Contact was saved successfully!',
            'info'
          );
          const id = this.emergency_contacts.findIndex((x) => {
            return x.id === contact.id;
          });
          this.emergency_contacts[id] = this._emergency_contact;
        });
    } else {
      this.loading.show();
      this._emergency_contact.emp_number = this.employee.emp_number;
      this.emergencyContactService
        .createEmpEmergencyContact(this._emergency_contact)
        .subscribe((contact) => {
          this._emergency_contact = contact;
          this.loading.hide();
          this.alert.success(
            'Emergency Contact',
            'Emergency Contact was saved successfully!'
          );
          this.emergency_contacts.push(contact);
          this.show_form = false;
        });
    }
  }
}
