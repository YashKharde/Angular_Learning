import { Component } from '@angular/core';
import { UserListService } from './services/user-list.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  count=0;
  title = 'appointment-app2';

  constructor(private userListService: UserListService){}

  onClick(){
    this.userListService.increment();
    this.count = this.userListService.getCount()
  }
}
