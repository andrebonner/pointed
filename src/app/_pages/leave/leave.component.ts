import { Component, OnInit } from '@angular/core';
import { LeaveRequest } from 'src/app/models/leave-request';
import { LeaveRequestComment } from 'src/app/models/leave-request-comment';
import { LeaveRequestService } from 'src/app/services/leave-request.service';
import { LoaderService } from 'src/app/services/loader.service';
import { ModalService } from 'src/app/services/modal.service';

@Component({
  selector: 'app-leave',
  templateUrl: './leave.component.html',
  styleUrls: ['./leave.component.scss'],
})
export class LeaveComponent implements OnInit {
  public leave_requests: LeaveRequest[];
  public leave_request_comments: LeaveRequestComment[];
  public request_comment: LeaveRequestComment;
  public records: any;
  public actions: string[];

  constructor(
    private leaveRequestService: LeaveRequestService,
    private loading: LoaderService,
    private modal: ModalService
  ) {
    this.actions = ['Approve', 'Cancel', 'Reject'];
    this.request_comment = {
      id: 0,
      created: new Date(),
      created_by_id: 0,
      created_by_name: '',
      created_by_emp_number: 0,
      leave_request_id: 0,
    };
  }

  ngOnInit() {
    this.getRecords(1);
  }

  getRecords(val: number) {
    this.loading.show();
    this.leaveRequestService.getLeaves(val).subscribe(
      (response) => {
        this.leave_requests = response.data;
        this.records = response;
        this.loading.hide();
      },
      (error) => {
        this.loading.hide();
      }
    );
  }

  lengthDays(leave: any) {
    return leave
      .map((item) => item.length_days)
      .reduce((prev, cur) => {
        return parseFloat(prev) + parseFloat(cur);
      }, 0);
  }

  leaveBalance(leave: any) {
    return leave
      .map((item) => item.leave_entitlement.days_used)
      .reduce((prev, cur) => {
        return parseFloat(prev) + parseFloat(cur);
      }, 0);
  }

  selectAction(leave: any) {}

  addComment(leave_request: any) {
    this.leave_request_comments = leave_request.request_comments;
    this.request_comment.leave_request_id = leave_request.id;
    this.modal.open('leave_comment');
  }

  onCommentSubmit() {}

  closeComment() {
    this.leave_request_comments = [];
    this.modal.close('leave_comment');
  }
}
