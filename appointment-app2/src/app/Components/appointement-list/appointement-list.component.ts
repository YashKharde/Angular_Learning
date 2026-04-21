import { Component } from '@angular/core';
import { UserListService } from 'src/app/services/user-list.service';
@Component({
  selector: 'app-appointement-list',
  templateUrl: './appointement-list.component.html',
  styleUrls: ['./appointement-list.component.css'],
  providers: [UserListService]
})
export class AppointementListComponent {
  localCount = 0;
 
  constructor(private userListService: UserListService){}

  onClick(){
    console.log('Hello from onClick')
    this.userListService.increment();
    this.localCount=this.userListService.getCount();
  }
}
