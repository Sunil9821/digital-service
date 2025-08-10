import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/services/common.service';

@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss']
})
export class BreadcrumbComponent {

  breadcrumbArr :any = [];

  constructor(private router:Router, private commonService:CommonService){}

  ngOnInit():void{
    console.log(this.router.url);
    this.getBreadcrumb();
  }

  getBreadcrumb(){
    let url :any = this.router.url;
    this.commonService.getBreadcrumb().subscribe((res:any)=>{
      // let urlarr = this.router.url.split('/');
      this.breadcrumbArr = [];
      let urlarr = res.split('/');
      urlarr.map((ele:any)=>{
        if(ele!=''){
          this.breadcrumbArr.push(
            {label:ele, url:url.split(ele)[0].toString()+ele}
          )
        }
      })
    },(err:any)=>{
      console.log(err)
    })
  }
}
