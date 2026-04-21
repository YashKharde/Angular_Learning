import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AddUserService {

  UserName:string = ''
  UserTask:String = ''
  id:number = 0


  addUser(name:string,task:string){
    this.UserTask=name;
    this.UserTask=task;
    this.id++;
  }

  getUser(){

  }
}
