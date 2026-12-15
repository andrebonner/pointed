import { BrowserModule, Title } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './_pages/home/home.component';
import { LoginComponent } from './_pages/login/login.component';
import { AppLayoutComponent } from './_layouts/app-layout/app-layout.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { DashboardComponent } from './_pages/dashboard/dashboard.component';
import { EmployeesComponent } from './_pages/employees/employees.component';
import { AddEmployeeComponent } from './_pages/add-employee/add-employee.component';
import { EditEmployeeComponent } from './_pages/edit-employee/edit-employee.component';
import { ForgotpasswordComponent } from './_pages/forgotpassword/forgotpassword.component';
import { ConfirmpasswordComponent } from './_pages/confirmpassword/confirmpassword.component';
import { AuthLayoutComponent } from './_layouts/auth-layout/auth-layout.component';
import { ListEmployeesComponent } from './_partials/list-employees/list-employees.component';
import { ModalComponent } from './_partials/modal/modal.component';
import { GridEmployeesComponent } from './_partials/grid-employees/grid-employees.component';
import { AdminComponent } from './_pages/admin/admin.component';
import { AdminLocationsComponent } from './_pages/admin/admin-locations/admin-locations.component';
import { AdminLocationsEditComponent } from './_pages/admin/admin-locations-edit/admin-locations-edit.component';
import { LoaderComponent } from './_partials/loader/loader.component';
import { CommonModule } from '@angular/common';
import { ToastMessagesComponent } from './_partials/toast-messages/toast-messages.component';
import { ReversePipe } from './pipes/reverse.pipe';
import { ToastService } from './services/toast.service';
import { AdminUsersComponent } from './_pages/admin/admin-users/admin-users.component';
import { AdminUsersEditComponent } from './_pages/admin/admin-users-edit/admin-users-edit.component';
import { AdminNationalitiesComponent } from './_pages/admin/admin-nationalities/admin-nationalities.component';
import { SectionMenuComponent } from './_partials/section-menu/section-menu.component';
import { JobTitlesComponent } from './_pages/admin/job-titles/job-titles.component';
import { JobTitlesEditComponent } from './_pages/admin/job-titles-edit/job-titles-edit.component';
import { JobCategoriesComponent } from './_pages/admin/job-categories/job-categories.component';
import { PayGradesComponent } from './_pages/admin/pay-grades/pay-grades.component';
import { PayGradesEditComponent } from './_pages/admin/pay-grades-edit/pay-grades-edit.component';
import { EmploymentStatusComponent } from './_pages/admin/employment-status/employment-status.component';
import { SkillsComponent } from './_pages/admin/skills/skills.component';
import { ModalDialogComponent } from './_partials/modal-dialog/modal-dialog.component';
import { AlertDialogComponent } from './_partials/alert-dialog/alert-dialog.component';
import { PaginationComponent } from './_partials/pagination/pagination.component';
import { LeaveComponent } from './_pages/leave/leave.component';
import { CandidatesComponent } from './_pages/recruitment/candidates/candidates.component';
import { VacanciesComponent } from './_pages/recruitment/vacancies/vacancies.component';
import { CandidateEditComponent } from './_pages/recruitment/candidate-edit/candidate-edit.component';
import { VacanciesEditComponent } from './_pages/recruitment/vacancies-edit/vacancies-edit.component';
import { EducationComponent } from './_pages/admin/education/education.component';
import { LicensesComponent } from './_pages/admin/licenses/licenses.component';
import { LanguagesComponent } from './_pages/admin/languages/languages.component';
import { MembershipsComponent } from './_pages/admin/memberships/memberships.component';
import { ContactComponent } from './_pages/edit-employee/contact/contact.component';
import { DetailsComponent } from './_pages/edit-employee/details/details.component';
import { EmergencyContactsComponent } from './_pages/edit-employee/emergency-contacts/emergency-contacts.component';
import { DependentsComponent } from './_pages/edit-employee/dependents/dependents.component';
import { ImmigrationComponent } from './_pages/edit-employee/immigration/immigration.component';
import { JobComponent } from './_pages/edit-employee/job/job.component';
import { SalaryComponent } from './_pages/edit-employee/salary/salary.component';
import { TaxExemptionsComponent } from './_pages/edit-employee/tax-exemptions/tax-exemptions.component';
import { ReportToComponent } from './_pages/edit-employee/report-to/report-to.component';
import { QualificationsComponent } from './_pages/edit-employee/qualifications/qualifications.component';
import { MembershipsComponent as EmpMembership } from './_pages/edit-employee/memberships/memberships.component';

@NgModule({
  declarations: [
    AppComponent,
    AppLayoutComponent,
    DashboardComponent,
    // Admin Components
    AdminComponent,
    AdminLocationsComponent,
    AdminLocationsEditComponent,
    AdminUsersComponent,
    AdminUsersEditComponent,
    AdminNationalitiesComponent,
    EducationComponent,
    EmploymentStatusComponent,
    JobTitlesComponent,
    JobTitlesEditComponent,
    JobCategoriesComponent,
    LanguagesComponent,
    LicensesComponent,
    MembershipsComponent,
    PayGradesComponent,
    PayGradesEditComponent,
    SkillsComponent,
    // Employee Components
    AddEmployeeComponent,
    EditEmployeeComponent,
    ContactComponent,
    DetailsComponent,
    DependentsComponent,
    EmergencyContactsComponent,
    EmployeesComponent,
    EmpMembership,
    ImmigrationComponent,
    JobComponent,
    QualificationsComponent,
    ReportToComponent,
    SalaryComponent,
    TaxExemptionsComponent,
    ListEmployeesComponent,
    GridEmployeesComponent,
    // Leave Components
    LeaveComponent,
    // Partials Components
    ReversePipe,
    LoaderComponent,
    ModalComponent,
    SectionMenuComponent,
    ToastMessagesComponent,
    ModalDialogComponent,
    AlertDialogComponent,
    PaginationComponent,
    // Recriutment Components
    CandidatesComponent,
    CandidateEditComponent,
    VacanciesComponent,
    VacanciesEditComponent,
    // --------------------
    HomeComponent,
    // Authentication Components
    AuthLayoutComponent,
    LoginComponent,
    ForgotpasswordComponent,
    ConfirmpasswordComponent,
    // ----------------------
  ],
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    AppRoutingModule,
    HttpClientModule,
  ],
  providers: [ToastService, Title],
  bootstrap: [AppComponent],
})
export class AppModule {}
