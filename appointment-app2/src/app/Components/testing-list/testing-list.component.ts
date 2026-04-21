import { Component } from '@angular/core';
import { tick } from '@angular/core/testing';
import {UserListService} from 'src/app/services/user-list.service'

@Component({
  selector: 'app-testing-list',
  templateUrl: './testing-list.component.html',
  styleUrls: ['./testing-list.component.css']
})
export class TestingListComponent {

  rootCount = 0
  constructor(private userListService: UserListService){}

  onClick(){
    console.log("Hello from onClick")
    this.userListService.increment()
    this.rootCount= this.userListService.getCount()
  }

}
