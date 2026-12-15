import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss'],
})
export class PaginationComponent implements OnInit {
  @Input() data;
  @Output() pageChange = new EventEmitter<number>();
  constructor() {}

  ngOnInit() {}

  setPage(num: number) {
    if (this.data.current_page != num) {
      this.pageChange.emit(num);
    }
  }
}
