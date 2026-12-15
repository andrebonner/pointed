import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Country } from 'src/app/models/country';
import { Location } from 'src/app/models/location';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { CountryService } from 'src/app/services/country.service';
import { LoaderService } from 'src/app/services/loader.service';
import { LocationService } from 'src/app/services/location.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-admin-locations-edit',
  templateUrl: './admin-locations-edit.component.html',
  styleUrls: ['./admin-locations-edit.component.scss'],
})
export class AdminLocationsEditComponent implements OnInit {
  public location: Location;
  public countries: Country[];

  constructor(
    private locationService: LocationService,
    private countryService: CountryService,
    private loading: LoaderService,
    private alert: AlertDialogService,
    private toast: ToastService,
    private activatedRoute: ActivatedRoute,
    private _router: Router
  ) {
    this.location = {
      id: 0,
      name: '',
    };
  }

  ngOnInit() {
    let id = +this.activatedRoute.snapshot.paramMap.get('id');
    if (id > 0) {
      this.loading.show();
      this.locationService.getLocation(id).subscribe((location) => {
        this.location = location;
        this.loading.hide();
      });
    }

    this.countryService.getCountries(0).subscribe((countries) => {
      this.countries = countries;
    });
  }

  onSubmit(form: any) {
    if (this.location.id > 0) {
      this.loading.show();
      this.locationService
        .updateLocation(this.location, this.location.id)
        .subscribe((location) => {
          this.location = location;
          this.toast.sendMessage('Location saved successfully', 'info');
          this.alert.info('Locations', 'Location saved successfully');
          this.loading.hide();
        });
    } else {
      this.loading.show();
      this.locationService
        .createLocation(this.location)
        .subscribe((location) => {
          this.location = location;
          this.toast.sendMessage('Location created successfully', 'success');
          this.alert.success('Locations', 'Location created successfully');
          this._router.navigateByUrl(
            '/admin/locations/edit/' + this.location.id
          );
          this.loading.hide();
        });
    }
  }
}
