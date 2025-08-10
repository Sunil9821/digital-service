import { Component } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { BreadcrumbComponent } from '../breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-side-panel',
  templateUrl: './side-panel.component.html',
  styleUrls: ['./side-panel.component.scss']
})
export class SidePanelComponent {

  activeUrl :any;
  listArray :any = [];
  role :any = 'incharge';
  breadCrumb = BreadcrumbComponent;

  constructor(private apiService:ApiService){
    this.role = localStorage.getItem('role')?localStorage.getItem('role'):'incharge';
  }

  ngOnInit(){
    this.activeUrl = this.apiService.router.url;
    this.generateList();
    this.getActivePage();
  }

  routeTo(url?:any){
    // this.activeUrl = url;
  }

  generateList(){
    
    switch(this.role){
      case 'admin':
        this.listArray = ['employees', 'customers'];
        break;
      case 'incharge':
        this.listArray = ['dashboard', 'profile', 'change-password'];
        break;
      case 'associate':
        this.listArray = ['dashboard', 'profile', 'change-password'];
        break;
      }
  }

  getActivePage(){
    this.apiService.commonService.getBreadcrumb().subscribe((res:any)=>{
      this.activeUrl = this.apiService.router.url;
    })
  }

  
}
