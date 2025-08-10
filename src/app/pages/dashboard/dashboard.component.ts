import { Component } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {

  role :any;
  userdata :any;
  taskList :any = [];

  constructor(private apiService:ApiService){
    this.role = localStorage.getItem('role');
    this.userdata = JSON.parse(localStorage.getItem('userdata') || '');
    this.apiService.commonService.setBreacrumb();
  }

  ngOnInit():void{
    this.getTasks();
  }

  getTasks(){
    console.log('gettasks');
    let url :any;
    if(this.role=='incharge'){
      url = `getTasks?createdby=${this.userdata.username}`;
    }else{
      url = `getTasks?assignto=${this.userdata.username}`;
    }

    this.apiService.dataGet(url).subscribe((res:any)=>{
      console.log(res);
      if(res && res.status=='success' && res.data){
        this.taskList = res['data'];
      }
    },err=>{
      console.log(err);
    })
  }

  addTask(){
    this.apiService.commonService.taskMode = 'new';
    this.apiService.routeToPage('/home/dashboard/new-task');
  }

  editOrView(taskdata?:any, action?:any){
    console.log('editOrView', action);
    this.apiService.commonService.taskMode = action;
    this.apiService.commonService.taskData = taskdata;
    if(this.role=='incharge'){
      this.apiService.routeToPage('/home/dashboard/task');
    }else{
      this.apiService.routeToPage('/home/dashboard/update-task'); 
    }
    
  }
}
