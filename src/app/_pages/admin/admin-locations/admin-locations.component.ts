import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LocationService } from 'src/app/services/location.service';
import { Location } from 'src/app/models/location';
import { LoaderService } from 'src/app/services/loader.service';
import { AlertDialogService } from 'src/app/services/alert-dialog.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-admin-locations',
  templateUrl: './admin-locations.component.html',
  styleUrls: ['./admin-locations.component.scss'],
})
export class AdminLocationsComponent implements OnInit {
  public locations: Location[];
  public records: any;

  constructor(
    private locationService: LocationService,
    private loading: LoaderService,

    private _router: Router
  ) {}

  ngOnInit() {
    this.getRecords(1);
  }

  editLocation(id: number) {
    this._router.navigateByUrl('/admin/locations/edit/' + id);
  }

  getRecords(val) {
    this.loading.show();
    this.locationService.getLocations(val).subscribe((response) => {
      this.locations = response.data;
      this.records = response;
      this.loading.hide();
    });
  }
}
