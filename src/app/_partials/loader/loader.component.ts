import { Component, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LoaderService } from 'src/app/services/loader.service';

@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss'],
})
export class LoaderComponent implements OnInit {
  show_loader: boolean;
  constructor(private loader: LoaderService) {
    this.show_loader = false;
  }

  ngOnInit() {
    this.loader.add(this);
  }

  show(): void {
    this.show_loader = true;
  }

  hide(): void {
    this.show_loader = false;
  }
}
