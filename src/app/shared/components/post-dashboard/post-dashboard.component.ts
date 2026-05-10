import { Component, OnInit } from '@angular/core';
import { postArrData } from '../../const/post.data';
import { Ipost } from '../../models/post';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
  postData : Array<Ipost> = []
  constructor() { }
  ngOnInit(): void {
    this.postData = postArrData
  }

}
