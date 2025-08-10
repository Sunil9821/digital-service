import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment.development';

import { CommonService } from './common.service';


@Injectable({
  providedIn: 'root'
})
export class ApiService {

  apiUrl = environment.apiUrl+'/';

  // employeeMode :any = 'new';
  // employeeData: any;

  constructor(private http:HttpClient, public router:Router, public commonService:CommonService) { }

  dataLogin(json?:any){
    let url = `${this.apiUrl}login`;
    return this.http.post(url, json);
  }

  dataGet(url?:any){
    url = `${this.apiUrl}${url}`
    return this.http.get(url);
  }

  dataGetAttach(url?:any){
    url = `${this.apiUrl}${url}`
    return this.http.get(url, {responseType: 'blob'});
  }

  dataPost(url?:any, json?:any){
    url = `${this.apiUrl}${url}`;
    return this.http.post(url, json);
  }

  routeToPage(page?:any){
    this.router.navigateByUrl(page)
  }
}
