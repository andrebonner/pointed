import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthGuard } from './auth.guard';
import { AppLayoutComponent } from './_layouts/app-layout/app-layout.component';
import { AuthLayoutComponent } from './_layouts/auth-layout/auth-layout.component';
import { AddEmployeeComponent } from './_pages/add-employee/add-employee.component';
import { AdminLocationsEditComponent } from './_pages/admin/admin-locations-edit/admin-locations-edit.component';
import { AdminLocationsComponent } from './_pages/admin/admin-locations/admin-locations.component';
import { AdminNationalitiesComponent } from './_pages/admin/admin-nationalities/admin-nationalities.component';
import { AdminUsersEditComponent } from './_pages/admin/admin-users-edit/admin-users-edit.component';
import { AdminUsersComponent } from './_pages/admin/admin-users/admin-users.component';
import { AdminComponent } from './_pages/admin/admin.component';
import { EducationComponent } from './_pages/admin/education/education.component';
import { EmploymentStatusComponent } from './_pages/admin/employment-status/employment-status.component';
import { JobCategoriesComponent } from './_pages/admin/job-categories/job-categories.component';
import { JobTitlesEditComponent } from './_pages/admin/job-titles-edit/job-titles-edit.component';
import { JobTitlesComponent } from './_pages/admin/job-titles/job-titles.component';
import { LanguagesComponent } from './_pages/admin/languages/languages.component';
import { LicensesComponent } from './_pages/admin/licenses/licenses.component';
import { MembershipsComponent } from './_pages/admin/memberships/memberships.component';
import { PayGradesEditComponent } from './_pages/admin/pay-grades-edit/pay-grades-edit.component';
import { PayGradesComponent } from './_pages/admin/pay-grades/pay-grades.component';
import { SkillsComponent } from './_pages/admin/skills/skills.component';
import { ConfirmpasswordComponent } from './_pages/confirmpassword/confirmpassword.component';
import { DashboardComponent } from './_pages/dashboard/dashboard.component';
import { ContactComponent } from './_pages/edit-employee/contact/contact.component';
import { DependentsComponent } from './_pages/edit-employee/dependents/dependents.component';
import { DetailsComponent } from './_pages/edit-employee/details/details.component';
import { EditEmployeeComponent } from './_pages/edit-employee/edit-employee.component';
import { EmergencyContactsComponent } from './_pages/edit-employee/emergency-contacts/emergency-contacts.component';
import { ImmigrationComponent } from './_pages/edit-employee/immigration/immigration.component';
import { JobComponent } from './_pages/edit-employee/job/job.component';
import { QualificationsComponent } from './_pages/edit-employee/qualifications/qualifications.component';
import { MembershipsComponent as EmpMembershipsComponent } from './_pages/edit-employee/memberships/memberships.component';
import { ReportToComponent } from './_pages/edit-employee/report-to/report-to.component';
import { SalaryComponent } from './_pages/edit-employee/salary/salary.component';
import { TaxExemptionsComponent } from './_pages/edit-employee/tax-exemptions/tax-exemptions.component';
import { EmployeesComponent } from './_pages/employees/employees.component';
import { ForgotpasswordComponent } from './_pages/forgotpassword/forgotpassword.component';
import { HomeComponent } from './_pages/home/home.component';
import { LeaveComponent } from './_pages/leave/leave.component';
import { LoginComponent } from './_pages/login/login.component';
import { CandidateEditComponent } from './_pages/recruitment/candidate-edit/candidate-edit.component';
import { CandidatesComponent } from './_pages/recruitment/candidates/candidates.component';
import { VacanciesEditComponent } from './_pages/recruitment/vacancies-edit/vacancies-edit.component';
import { VacanciesComponent } from './_pages/recruitment/vacancies/vacancies.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    pathMatch: 'full',
    data: { title: 'Welcome' },
  },
  {
    path: '',
    component: AppLayoutComponent,
    children: [
      {
        path: 'admin',
        children: [
          {
            path: '',
            component: AdminComponent,
            data: { title: 'Admin', roles: ['Admin'] },
            canActivate: [AuthGuard],
          },
          {
            path: 'education',
            children: [
              {
                path: '',
                component: EducationComponent,
                data: { title: 'Admin Education', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
            ],
          },
          {
            path: 'employment-status',
            children: [
              {
                path: '',
                component: EmploymentStatusComponent,
                data: { title: 'Admin Employment Status', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
            ],
          },
          {
            path: 'job-titles',
            children: [
              {
                path: '',
                component: JobTitlesComponent,
                data: { title: 'Admin Job Titles', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
              {
                path: 'add',
                component: JobTitlesEditComponent,
                data: { title: 'Admin Add Job Title', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
              {
                path: 'edit/:id',
                component: JobTitlesEditComponent,
                data: { title: 'Admin Edit Job Title', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
            ],
          },
          {
            path: 'job-categories',
            children: [
              {
                path: '',
                component: JobCategoriesComponent,
                data: { title: 'Admin Job Categories', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
            ],
          },
          {
            path: 'languages',
            component: LanguagesComponent,
            data: { title: 'Admin Languages', roles: ['Admin'] },
            canActivate: [AuthGuard],
          },
          {
            path: 'licenses',
            component: LicensesComponent,
            data: { title: 'Admin Licenses', roles: ['Admin'] },
            canActivate: [AuthGuard],
          },
          {
            path: 'locations',
            children: [
              {
                path: '',
                component: AdminLocationsComponent,
                data: { title: 'Admin Locations', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
              {
                path: 'add',
                component: AdminLocationsEditComponent,
                data: { title: 'Admin Add Location', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
              {
                path: 'edit/:id',
                component: AdminLocationsEditComponent,
                data: { title: 'Admin Edit Location', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
            ],
          },
          {
            path: 'memberships',
            children: [
              {
                path: '',
                component: MembershipsComponent,
                data: { title: 'Admin Memberships', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
            ],
          },
          {
            path: 'nationalities',
            children: [
              {
                path: '',
                component: AdminNationalitiesComponent,
                data: { title: 'Admin Nationalities', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
            ],
          },
          {
            path: 'pay-grades',
            children: [
              {
                path: '',
                component: PayGradesComponent,
                data: { title: 'Admin Pay Grades', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
              {
                path: 'add',
                component: PayGradesEditComponent,
                data: { title: 'Admin Add Pay Grade', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
              {
                path: 'edit/:id',
                component: PayGradesEditComponent,
                data: { title: 'Admin Edit Pay Grade', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
            ],
          },
          {
            path: 'skills',
            children: [
              {
                path: '',
                component: SkillsComponent,
                data: { title: 'Admin Skills', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
            ],
          },
          {
            path: 'users',
            children: [
              {
                path: '',
                component: AdminUsersComponent,
                data: { title: 'Admin Users', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
              {
                path: 'add',
                component: AdminUsersEditComponent,
                data: { title: 'Admin Add User', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
              {
                path: 'edit/:id',
                component: AdminUsersEditComponent,
                data: { title: 'Admin Edit User', roles: ['Admin'] },
                canActivate: [AuthGuard],
              },
            ],
          },
        ],
      },
      {
        path: 'dashboard',
        component: DashboardComponent,
        data: { title: 'Dashboard' },
        canActivate: [AuthGuard],
      },
      {
        path: 'employees',
        children: [
          {
            path: '',
            component: EmployeesComponent,
            data: { title: 'Employees' },
            canActivate: [AuthGuard],
          },
          {
            path: 'add',
            component: AddEmployeeComponent,
            data: { title: 'Add Employee' },
            canActivate: [AuthGuard],
          },
          {
            path: 'edit/:id',
            component: EditEmployeeComponent,
            children: [
              {
                path: '',
                component: DetailsComponent,
                data: { title: 'Edit Employee - Personal Details' },
                canActivate: [AuthGuard],
              },
              {
                path: 'contact',
                component: ContactComponent,
                data: { title: 'Edit Employee - Contact' },
                canActivate: [AuthGuard],
              },
              {
                path: 'emergency-contacts',
                component: EmergencyContactsComponent,
                data: { title: 'Edit Employee - Emergency Contacts' },
                canActivate: [AuthGuard],
              },
              {
                path: 'dependents',
                component: DependentsComponent,
                data: { title: 'Edit Employee - Dependents' },
                canActivate: [AuthGuard],
              },
              {
                path: 'immigration',
                component: ImmigrationComponent,
                data: { title: 'Edit Employee - Immigration' },
                canActivate: [AuthGuard],
              },
              {
                path: 'job',
                component: JobComponent,
                data: { title: 'Edit Employee - Job' },
                canActivate: [AuthGuard],
              },
              {
                path: 'salary',
                component: SalaryComponent,
                data: { title: 'Edit Employee - Salary' },
                canActivate: [AuthGuard],
              },
              {
                path: 'tax-exemptions',
                component: TaxExemptionsComponent,
                data: { title: 'Edit Employee - Tax Exemptions' },
                canActivate: [AuthGuard],
              },
              {
                path: 'report-to',
                component: ReportToComponent,
                data: { title: 'Edit Employee - Report-to' },
                canActivate: [AuthGuard],
              },
              {
                path: 'qualifications',
                component: QualificationsComponent,
                data: { title: 'Edit Employee - Qualifications' },
                canActivate: [AuthGuard],
              },
              {
                path: 'memberships',
                component: EmpMembershipsComponent,
                data: { title: 'Edit Employee - Memberships' },
                canActivate: [AuthGuard],
              },
            ],
          },
        ],
      },
      {
        path: 'leave',
        children: [
          {
            path: '',
            component: LeaveComponent,
            data: { title: 'Leave List' },
            canActivate: [AuthGuard],
          },
        ],
      },
      {
        path: 'profile',
        component: EditEmployeeComponent,
        data: { title: 'Profile' },
        canActivate: [AuthGuard],
        children: [
          {
            path: '',
            component: DetailsComponent,
            data: { title: 'Profile - Personal Details' },
            canActivate: [AuthGuard],
          },
          {
            path: 'contact',
            component: ContactComponent,
            data: { title: 'Profile - Contact' },
            canActivate: [AuthGuard],
          },
          {
            path: 'emergency-contacts',
            component: EmergencyContactsComponent,
            data: { title: 'Profile - Emergency Contacts' },
            canActivate: [AuthGuard],
          },
          {
            path: 'dependents',
            component: DependentsComponent,
            data: { title: 'Profile - Dependents' },
            canActivate: [AuthGuard],
          },
          {
            path: 'immigration',
            component: ImmigrationComponent,
            data: { title: 'Profile - Immigration' },
            canActivate: [AuthGuard],
          },
          {
            path: 'job',
            component: JobComponent,
            data: { title: 'Profile - Job' },
            canActivate: [AuthGuard],
          },
          {
            path: 'salary',
            component: SalaryComponent,
            data: { title: 'Profile - Salary' },
            canActivate: [AuthGuard],
          },
          {
            path: 'tax-exemptions',
            component: TaxExemptionsComponent,
            data: { title: 'Profile - Tax Exemptions' },
            canActivate: [AuthGuard],
          },
          {
            path: 'report-to',
            component: ReportToComponent,
            data: { title: 'Profile - Report-to' },
            canActivate: [AuthGuard],
          },
          {
            path: 'qualifications',
            component: QualificationsComponent,
            data: { title: 'Profile - Qualifications' },
            canActivate: [AuthGuard],
          },
          {
            path: 'memberships',
            component: EmpMembershipsComponent,
            data: { title: 'Profile - Memberships' },
            canActivate: [AuthGuard],
          },
        ],
      },
      {
        path: 'recruitment',
        children: [
          {
            path: 'candidates',
            children: [
              {
                path: '',
                component: CandidatesComponent,
                data: { title: 'List of Candidates' },
                canActivate: [AuthGuard],
              },
              {
                path: 'add',
                component: CandidateEditComponent,
                data: { title: 'New Candidate' },
                canActivate: [AuthGuard],
              },
              {
                path: 'edit/:id',
                component: CandidateEditComponent,
                data: { title: 'Edit Candidate' },
                canActivate: [AuthGuard],
              },
            ],
          },
          {
            path: 'vacancies',
            children: [
              {
                path: '',
                component: VacanciesComponent,
                data: { title: 'List of Vacancies' },
                canActivate: [AuthGuard],
              },
              {
                path: 'add',
                component: VacanciesEditComponent,
                data: { title: 'New Vacancy' },
                canActivate: [AuthGuard],
              },
              {
                path: 'edit/:id',
                component: VacanciesEditComponent,
                data: { title: 'Edit Vacancy' },
                canActivate: [AuthGuard],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: 'login',
        component: LoginComponent,
        data: { title: 'Login' },
      },
      {
        path: 'forgot-password',
        component: ForgotpasswordComponent,
        data: { title: 'Forgot Password' },
      },
      {
        path: 'confirm-password/:token/:email',
        component: ConfirmpasswordComponent,
        data: { title: 'Forgot Password' },
      },
    ],
  },
  // otherwise redirect to home
  { path: '*', redirectTo: '' },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { enableTracing: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
