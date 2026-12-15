import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Education } from 'src/app/models/education';
import { EmpEducation } from 'src/app/models/emp-education';
import { EmpLanguage } from 'src/app/models/emp-language';
import { EmpLicense } from 'src/app/models/emp-license';
import { EmpSkill } from 'src/app/models/emp-skill';
import { EmpWorkExperience } from 'src/app/models/emp-work-experience';
import { Employee } from 'src/app/models/employee';
import { Language } from 'src/app/models/language';
import { License } from 'src/app/models/license';
import { Skill } from 'src/app/models/skill';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { AuthService } from 'src/app/services/auth.service';
import { EducationService } from 'src/app/services/education.service';
import { EmpEducationService } from 'src/app/services/emp-education.service';
import { EmpLanguageService } from 'src/app/services/emp-language.service';
import { EmpLicenseService } from 'src/app/services/emp-license.service';
import { EmpSkillService } from 'src/app/services/emp-skill.service';
import { EmpWorkExperienceService } from 'src/app/services/emp-work-experience.service';
import { EmployeeService } from 'src/app/services/employee.service';
import { LanguageService } from 'src/app/services/language.service';
import { LicenseService } from 'src/app/services/license.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ModalDialogService } from 'src/app/services/modal-dialog.service';
import { SkillService } from 'src/app/services/skill.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-qualifications',
  templateUrl: './qualifications.component.html',
  styleUrls: ['./qualifications.component.scss'],
})
export class QualificationsComponent implements OnInit {
  public employee: Employee;
  public work_experiences: EmpWorkExperience[];
  public _work_experience: EmpWorkExperience;
  public educations: EmpEducation[];
  public _education: EmpEducation;
  public levels: Education[];
  public skills: EmpSkill[];
  public _skill: EmpSkill;
  public l_skills: Skill[];
  public languages: EmpLanguage[];
  public _language: EmpLanguage;
  public l_languages: Language[];
  public fluencies: any;
  public competencies: any;
  public licenses: EmpLicense[];
  public _license: EmpLicense;
  public license_types: License[];

  public show_form: string;

  constructor(
    private _router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private employeeService: EmployeeService,
    private workExperienceService: EmpWorkExperienceService,
    private educationService: EmpEducationService,
    private levelService: EducationService,
    private skillService: EmpSkillService,
    private lSkillService: SkillService,
    private languageService: EmpLanguageService,
    private lLanguageService: LanguageService,
    private licenseService: EmpLicenseService,
    private licenseTypeService: LicenseService,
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

    this._work_experience = {
      id: 0,
      emp_number: 0,
      eexp_seqno: 0,
    };

    this._education = {
      id: 0,
      emp_number: 0,
      education_id: 0,
    };

    this._skill = {
      id: 0,
      emp_number: 0,
      skill_id: 0,
      years_of_exp: 0,
      comments: '',
    };

    this._language = {
      id: 0,
      emp_number: 0,
      lang_id: 0,
      fluency: 0,
      competency: 0,
      comments: '',
    };

    this._license = {
      id: 0,
      emp_number: 0,
      license_id: 0,
      license_no: '',
      license_issued_date: new Date(),
      license_expiry_date: new Date(),
    };
  }

  ngOnInit() {
    if (this._router.url == '/profile') {
      let user = this.authService.getUser();
      this.employee = user.employee;
    }
    this.levelService
      .getEducations(0)
      .subscribe((educations) => (this.levels = educations));
    this.lSkillService
      .getSkills(0)
      .subscribe((skills) => (this.l_skills = skills));
    this.lLanguageService
      .getLanguages(0)
      .subscribe((languages) => (this.l_languages = languages));
    this.fluencies = [
      { id: 1, name: 'Writing' },
      { id: 2, name: 'Speaking' },
      { id: 3, name: 'Reading' },
    ];
    this.competencies = [
      { id: 1, name: 'Poor' },
      { id: 2, name: 'Basic' },
      { id: 3, name: 'Good' },
      { id: 4, name: 'Mother Tongue' },
    ];
    this.licenseTypeService
      .getLicenses(0)
      .subscribe((license_types) => (this.license_types = license_types));
  }

  ngAfterContentChecked() {
    if (this.employeeService.employee && !this.employee.emp_number) {
      this.employeeService.getCurEmployee().subscribe((employee) => {
        this.employee = employee;
        this.work_experiences = employee.emp_work_experiences;
        this.educations = employee.emp_education;
        this.skills = employee.emp_skills;
        this.languages = employee.emp_languages;
        this.languages.forEach((l) => {
          const comp_index = this.competencies.findIndex(
            (x) => x.id === parseInt(l.competency.toString())
          );
          const flu_index = this.fluencies.findIndex(
            (x) => x.id === parseInt(l.fluency.toString())
          );
          l.competency_text = this.competencies[comp_index].name;
          l.fluency_text = this.fluencies[flu_index].name;
        });
        this.licenses = employee.emp_licenses;
      });
    }
  }

  addWorkExperience() {
    this.show_form = 'work_experience';
    this._work_experience = {
      id: 0,
      emp_number: this.employee.emp_number,
      eexp_seqno: 0,
    };
  }

  editWorkExperience(work_experience: EmpWorkExperience) {
    this.show_form = 'work_experience';
    this._work_experience = work_experience;
  }

  deleteWorkExperience(work_experience: EmpWorkExperience) {
    this.modalDialog.open('confirm', {
      title: 'Delete Work Experience',
      text: 'Are you sure you want to delete work experience?',
      ok_button: 'Delete',
      cancel_button: 'Cancel',
      type: 'danger',
      ok_button_func: () => {
        this.loading.show();
        this.workExperienceService
          .deleteEmpWorkExperience(work_experience.id)
          .subscribe((res) => {
            this.toast.sendMessage(
              'Work Experience deleted successfully!',
              'success'
            );
            this.modalDialog.close('confirm');
            const id = this.work_experiences.findIndex((x) => {
              return x.id === work_experience.id;
            });
            this.work_experiences.splice(id, 1);
            this.loading.hide();
          });
      },
    });
  }

  onSubmitWorkExperience(form: any) {
    if (this._work_experience.id) {
      this.loading.show();
      this.workExperienceService
        .updateEmpWorkExperience(
          this._work_experience,
          this._work_experience.id
        )
        .subscribe((work_experience) => {
          this._work_experience = work_experience;
          this.loading.hide();
          this.toast.sendMessage('Work Experience saved successfully!', 'info');
          const id = this.work_experiences.findIndex((x) => {
            return x.id === this._work_experience.id;
          });
          this.work_experiences[id] = this._work_experience;
        });
    } else {
      this.loading.show();
      this.workExperienceService
        .createEmpWorkExperience(this._work_experience)
        .subscribe((work_experience) => {
          this._work_experience = work_experience;
          this.loading.hide();
          this.alert.success(
            'Work Experience',
            'Work Experience created successfully!'
          );
          this.work_experiences.push(this._work_experience);
          this.show_form = '';
        });
    }
  }

  addEducation() {
    this.show_form = 'education';
    this._education = {
      id: 0,
      emp_number: this.employee.emp_number,
      education_id: 0,
    };
  }

  editEducation(education: EmpEducation) {
    this.show_form = 'education';
    this._education = education;
  }

  deleteEducation(education: EmpEducation) {
    this.modalDialog.open('confirm', {
      title: 'Delete Education',
      text: 'Are you sure you want to delete education?',
      ok_button: 'Delete',
      cancel_button: 'Cancel',
      type: 'danger',
      ok_button_func: () => {
        this.loading.show();
        this.educationService
          .deleteEmpEducation(education.id)
          .subscribe((res) => {
            this.toast.sendMessage(
              'Education deleted successfully!',
              'success'
            );
            this.modalDialog.close('confirm');
            const id = this.educations.findIndex((x) => {
              return x.id === education.id;
            });
            this.educations.splice(id, 1);
            this.loading.hide();
          });
      },
    });
  }

  onSubmitEducation(form: any) {
    if (this._education.id) {
      this.loading.show();
      this.educationService
        .updateEmpEducation(this._education, this._education.id)
        .subscribe((education) => {
          this._education = education;
          this.loading.hide();
          this.toast.sendMessage('Education saved successfully!', 'info');
          const index = this.levels.findIndex(
            (x) => x.id === parseInt(this._education.education_id.toString())
          );
          const id = this.educations.findIndex((x) => {
            return x.id === this._education.id;
          });
          this._education.education = this.levels[index];
          this.educations[id] = this._education;
        });
    } else {
      this.loading.show();
      this.educationService
        .createEmpEducation(this._education)
        .subscribe((education) => {
          this._education = education;
          this.loading.hide();
          this.alert.success('Education', 'Education created successfully!');
          this.educations.push(this._education);
          this.show_form = '';
        });
    }
  }

  addSkill() {
    this.show_form = 'skill';
    this._skill = {
      id: 0,
      emp_number: this.employee.emp_number,
      skill_id: 0,
      years_of_exp: 0,
      comments: '',
    };
  }

  editSkill(skill: EmpSkill) {
    this.show_form = 'skill';
    this._skill = skill;
  }

  deleteSkill(skill: EmpSkill) {
    this.modalDialog.open('confirm', {
      title: 'Delete Skill',
      text: 'Are you sure you want to delete skill?',
      ok_button: 'Delete',
      cancel_button: 'Cancel',
      type: 'danger',
      ok_button_func: () => {
        this.loading.show();
        this.skillService.deleteEmpSkill(skill.id).subscribe((res) => {
          this.toast.sendMessage('Skill deleted successfully!', 'success');
          this.modalDialog.close('confirm');
          const id = this.skills.findIndex((x) => {
            return x.id === skill.id;
          });
          this.skills.splice(id, 1);
          this.loading.hide();
        });
      },
    });
  }

  onSubmitSkill(form: any) {
    if (this._skill.id) {
      this.loading.show();
      this.skillService
        .updateEmpSkill(this._skill, this._skill.id)
        .subscribe((skill) => {
          this._skill = skill;
          this.loading.hide();
          this.toast.sendMessage('Skill saved successfully!', 'info');
          const position = this.l_skills.findIndex(
            (x) => x.id === parseInt(this._skill.skill_id.toString())
          );
          const id = this.skills.findIndex((x) => {
            return x.id === this._skill.id;
          });
          this._skill.skill = this.l_skills[position];
          this.skills[id] = this._skill;
        });
    } else {
      this.loading.show();
      this.skillService.createEmpSkill(this._skill).subscribe((skill) => {
        this._skill = skill;
        this.loading.hide();
        this.alert.success('Skill', 'Skill created successfully!');
        const position = this.l_skills.findIndex(
          (x) => x.id === parseInt(this._skill.skill_id.toString())
        );
        this._skill.skill = this.l_skills[position];
        this.skills.push(this._skill);
      });
    }
  }

  addLanguage() {
    this.show_form = 'language';
    this._language = {
      id: 0,
      emp_number: this.employee.emp_number,
      lang_id: 0,
      fluency: 0,
      competency: 0,
      comments: '',
    };
  }

  editLanguage(language: EmpLanguage) {
    this.show_form = 'language';
    // const comp_index = this.competencies.findIndex(
    //   (x) => x.id === parseInt(language.competency.toString())
    // );
    // const flu_index = this.fluencies.findIndex(
    //   (x) => x.id === parseInt(language.competency.toString())
    // );

    // language.competency_text = this.competencies[comp_index].name;
    // language.fluency_text = this.fluencies[flu_index].name;
    this._language = language;
  }

  deleteLanguage(language: EmpLanguage) {
    this.modalDialog.open('confirm', {
      title: 'Delete Language',
      text: 'Are you sure you want to delete language?',
      ok_button: 'Delete',
      cancel_button: 'Cancel',
      type: 'danger',
      ok_button_func: () => {
        this.loading.show();
        this.languageService.deleteEmpLanguage(language.id).subscribe((res) => {
          this.toast.sendMessage('Language deleted successfully!', 'success');
          this.modalDialog.close('confirm');
          const id = this.languages.findIndex((x) => {
            return x.id === language.id;
          });
          this.languages.splice(id, 1);
          this.loading.hide();
        });
      },
    });
  }

  onSubmitLanguage(form: any) {
    if (this._language.id) {
      this.loading.show();
      this.languageService
        .updateEmpLanguage(this._language, this._language.id)
        .subscribe((language) => {
          this._language = language;
          this.loading.hide();
          this.toast.sendMessage('Language saved successfully!', 'info');
          const comp_index = this.competencies.findIndex(
            (x) => x.id === parseInt(language.competency.toString())
          );
          const flu_index = this.fluencies.findIndex(
            (x) => x.id === parseInt(language.fluency.toString())
          );
          const position = this.l_languages.findIndex(
            (x) => x.id === parseInt(language.lang_id.toString())
          );
          const id = this.languages.findIndex((x) => {
            return x.id === this._language.id;
          });
          this._language.competency_text = this.competencies[comp_index].name;
          this._language.fluency_text = this.fluencies[flu_index].name;
          this._language.language = this.l_languages[position];
          this.languages[id] = this._language;
        });
    } else {
      this.loading.show();
      this.languageService
        .createEmpLanguage(this._language)
        .subscribe((language) => {
          const comp_index = this.competencies.findIndex(
            (x) => x.id === parseInt(language.competency.toString())
          );
          const flu_index = this.fluencies.findIndex(
            (x) => x.id === parseInt(language.fluency.toString())
          );
          const position = this.l_languages.findIndex(
            (x) => x.id === parseInt(language.lang_id.toString())
          );
          this._language.competency_text = this.competencies[comp_index].name;
          this._language.fluency_text = this.fluencies[flu_index].name;
          this._language.language = this.l_languages[position];
          this._language = language;
          this.loading.hide();
          this.alert.success('Language', 'Language created successfully!');
          this.languages.push(this._language);
          this.show_form = '';
        });
    }
  }

  addLicense() {
    this.show_form = 'license';
    this._license = {
      id: 0,
      emp_number: this.employee.emp_number,
      license_id: 0,
      license_no: '',
      license_issued_date: new Date(),
      license_expiry_date: new Date(),
    };
  }

  editLicense(license: EmpLicense) {
    this.show_form = 'license';
    this._license = license;
  }

  deleteLicense(license: EmpLicense) {
    this.modalDialog.open('confirm', {
      title: 'Delete License',
      text: 'Are you sure you want to delete license?',
      ok_button: 'Delete',
      cancel_button: 'Cancel',
      type: 'danger',
      ok_button_func: () => {
        this.loading.show();
        this.licenseService.deleteEmpLicense(license.id).subscribe((res) => {
          this.toast.sendMessage('License deleted successfully!', 'success');
          this.modalDialog.close('confirm');
          const id = this.licenses.findIndex((x) => {
            return x.id === license.id;
          });
          this.licenses.splice(id, 1);
          this.loading.hide();
        });
      },
    });
  }

  onSubmitLicense(form: any) {
    if (this._license.id) {
      this.loading.show();
      this.licenseService
        .updateEmpLicense(this._license, this._license.id)
        .subscribe((license) => {
          this._license = license;
          this.loading.hide();
          this.toast.sendMessage('License saved successfully!', 'info');
          const lic_id = this.license_types.findIndex(
            (x) => x.id === parseInt(this._license.license_id.toString())
          );
          const id = this.licenses.findIndex((x) => {
            return x.id === this._license.id;
          });
          this._license.license = this.license_types[lic_id];
          this.licenses[id] = this._license;
        });
    } else {
      this.loading.show();
      this.licenseService
        .createEmpLicense(this._license)
        .subscribe((license) => {
          this._license = license;
          this.loading.hide();
          this.alert.success('License', 'License created successfully!');
          const lic_id = this.license_types.findIndex(
            (x) => x.id === parseInt(this._license.license_id.toString())
          );
          this._license.license = this.license_types[lic_id];
          this.licenses.push(this._license);
          this.show_form = '';
        });
    }
  }

  hideForm() {
    this.show_form = '';
  }
}
