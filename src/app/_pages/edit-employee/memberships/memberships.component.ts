import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CurrencyType } from 'src/app/models/currency-type';
import { EmpMemberDetail } from 'src/app/models/emp-member-detail';
import { Employee } from 'src/app/models/employee';
import { Membership } from 'src/app/models/membership';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { AuthService } from 'src/app/services/auth.service';
import { CurrencyTypeService } from 'src/app/services/currency-type.service';
import { EmpMemberDetailService } from 'src/app/services/emp-member-detail.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { LoaderService } from 'src/app/services/loader.service';
import { MembershipService } from 'src/app/services/membership.service';
import { ModalDialogService } from 'src/app/services/modal-dialog.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-memberships',
  templateUrl: './memberships.component.html',
  styleUrls: ['./memberships.component.scss'],
})
export class MembershipsComponent implements OnInit {
  public employee: Employee;
  public memberships: EmpMemberDetail[];
  public _membership: EmpMemberDetail;
  public membership_types: Membership[];
  public paid_bys: any;
  public currencies: CurrencyType[];

  public show_form: boolean;

  constructor(
    private _router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private employeeService: EmployeeService,
    private membershipService: EmpMemberDetailService,
    private membershipTypeService: MembershipService,
    private currencyTypeservice: CurrencyTypeService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private modalDialog: ModalDialogService,
    private toast: ToastService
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

    this._membership = {
      id: 0,
      emp_number: 0,
      membership_code: 0,
    };
  }

  ngOnInit() {
    if (this._router.url == '/profile') {
      let user = this.authService.getUser();
      this.employee = user.employee;
    }
    this.membershipTypeService
      .getMemberships(0)
      .subscribe((memberships) => (this.membership_types = memberships));
    this.paid_bys = [
      { id: 1, name: 'Company' },
      {
        id: 2,
        name: 'Individual',
      },
    ];
    this.currencyTypeservice
      .getCurrencyTypes(0)
      .subscribe((currency_types) => (this.currencies = currency_types));
  }

  ngAfterContentChecked() {
    if (this.employeeService.employee && !this.employee.emp_number) {
      this.employeeService.getCurEmployee().subscribe((employee) => {
        this.employee = employee;
        this.memberships = employee.emp_member_details;
      });
    }
  }

  addMembership() {
    this.show_form = true;
    this._membership = {
      id: 0,
      emp_number: this.employee.emp_number,
      membership_code: 0,
    };
  }

  editMembership(membership: EmpMemberDetail) {
    this.show_form = true;
    this._membership = membership;
  }

  deleteMembership(membership: EmpMemberDetail) {
    this.modalDialog.open('confirm', {
      title: 'Delete Basic Membership',
      text: 'Are you sure you want to delete basic membership?',
      ok_button: 'Delete',
      cancel_button: 'Cancel',
      type: 'danger',
      ok_button_func: () => {
        this.loading.show();
        this.membershipService
          .deleteEmpMemberDetail(membership.id)
          .subscribe((res) => {
            this.toast.sendMessage(
              'Membership deleted successfully!',
              'success'
            );
            this.modalDialog.close('confirm');
            const id = this.memberships.findIndex((x) => {
              return x.id === membership.id;
            });
            this.memberships.splice(id, 1);
            this.loading.hide();
          });
      },
    });
  }

  hideForm() {
    this.show_form = false;
  }

  onSubmit(form: any) {
    if (this._membership.id) {
      this.loading.show();
      this.membershipService
        .updateEmpMemberDetail(this._membership, this._membership.id)
        .subscribe((membership) => {
          this._membership = membership;
          this.loading.hide();
          const id = this.memberships.findIndex(
            (x) => x.id === this._membership.id
          );
          const mem_id = this.membership_types.findIndex(
            (x) => x.id == this._membership.membership_code
          );
          this._membership.membership = this.membership_types[mem_id];
          this.memberships[id] = this._membership;
          this.toast.sendMessage('Membership was saved successfully!', 'info');
        });
    } else {
      this.loading.show();
      this.membershipService
        .createEmpMemberDetail(this._membership)
        .subscribe((membership) => {
          this._membership = membership;
          this.loading.hide();
          const mem_id = this.membership_types.findIndex(
            (x) => x.id == this._membership.membership_code
          );
          this._membership.membership = this.membership_types[mem_id];
          this.memberships.push(this._membership);
          this.alert.success(
            'Membership',
            'Membership was created successfully!'
          );
          this.show_form = false;
        });
    }
  }
}
