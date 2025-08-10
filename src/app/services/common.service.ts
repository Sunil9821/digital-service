import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  employeeMode :any = 'new';
  employeeData :any;

  taskMode :any = 'new';
  taskData :any;

  breadcrumb :any = new BehaviorSubject('');
  url :any;

  constructor(private router:Router) { 
    this.url = this.router.url;
  }

  setBreacrumb(url?:any){
    this.breadcrumb.next(this.router.url);
  }

  getBreadcrumb(){
    return this.breadcrumb.asObservable();
  }
}
