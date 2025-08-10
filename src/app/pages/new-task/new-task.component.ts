import { Component } from '@angular/core';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from 'src/app/services/api.service';
import * as moment from 'moment';

@Component({
  selector: 'app-new-task',
  templateUrl: './new-task.component.html',
  styleUrls: ['./new-task.component.scss']
})
export class NewTaskComponent {

  employeesList :any;
  mode :any = 'new';
  taskData :any = {};
  taskForm :any;
  userdata :any;

  constructor(private apiService:ApiService){
    this.userdata = JSON.parse(localStorage.getItem('userdata') || '');
    this.apiService.commonService.setBreacrumb();
  }

  ngOnInit():void{
    this.getEmployees();
    this.loadTaskForm();
    this.mode = this.apiService.commonService.taskMode;
    if(this.mode != 'new'){
      this.taskData = this.apiService.commonService.taskData;
      setTimeout(() => {
        this.fillTaskForm();
      }, 0);
    }
  }

  loadTaskForm(){
    this.taskForm = new FormGroup({
      assignto : new FormControl('', [Validators.required]),
      tasktype : new FormControl('', [Validators.required]),
      priority : new FormControl('', [Validators.required]),
      taskdate : new FormControl('', [Validators.required]),
      description : new FormControl('', [Validators.required]),
      inchargeremarks : new FormControl('', [])
    })
    setTimeout(() => {
      this.taskForm.controls.taskdate.setValue(moment(new Date()).format('yyyy-MM-DD'));
      this.taskForm.controls.taskdate.disable();
    }, 0);
  }

  approveOrReject(status?:any){
    console.log('approveOrReject');

    if(status && status !='' && !this.taskForm.controls.inchargeremarks.value){
      alert('enter incharge remarks');
      return;
    }
    let json = this.taskData;
    json.status = status;
    json.inchargeremarks = this.taskForm.controls.inchargeremarks.value;

    let url = `newTask`;
    this.apiService.dataPost(url, json).subscribe((res:any)=>{
      console.log(res);
      if(res && res.status=='success'){
        alert(res.message);
        this.apiService.routeToPage('/home/dashboard');
      }else{
        alert(res.message)
      }
    },err=>{
      console.log(err);
    })
  }

  submitTask(status?:any){
   
    let url = `newTask`;
    let user = this.employeesList.find((e:any)=>{
      return e.username == this.taskForm.controls.assignto.value
    })
    let json :any = {
      assignuser: user.firstname +' '+user.lastname,
      assignto: user.username,
      tasktype: this.taskForm.controls.tasktype.value,
      priority: this.taskForm.controls.priority.value,
      taskdate: this.taskForm.controls.taskdate.value,
      description: this.taskForm.controls.description.value,
      status: status?status:'pending',
      createdby: this.userdata.username,
    }

    if(this.mode=='edit'){
      json.tid = this.taskData.tid;
      json.createdby = this.taskData.createdby;
      json.updatedby = this.userdata.username;      
      json.updateddate = moment(new Date).format('YYYY-MM-DD');
    }

    this.apiService.dataPost(url, json).subscribe((res:any)=>{
      console.log(res);
      if(res && res.status=='success'){
        alert(res.message);
        this.apiService.routeToPage('/home/dashboard');
      }else{
        alert(res.message)
      }
    },err=>{
      console.log(err);
      
    })
  }

  getEmployees(){
    console.log('getEmployees');
    
    let url = `getAllEmployees`;

    this.apiService.dataGet(url).subscribe((res:any)=>{
      console.log(res);
      if(res && res['data']){
        this.employeesList = res['data'].filter((e:any)=>{
          return e.role == "associate"
        })
      }
    },err=>{
      console.log(err);
    })
  }


  fillTaskForm(){
    console.log('fillTaskForm');
    
    this.taskForm.controls.assignto.setValue(this.taskData.assignto);
    this.taskForm.controls.tasktype.setValue(this.taskData.tasktype);
    this.taskForm.controls.priority.setValue(this.taskData.priority);
    this.taskForm.controls.description.setValue(this.taskData.description);
    this.taskForm.controls.taskdate.setValue(this.taskData.taskdate);

    if(this.mode == 'view' || this.taskData.status=='submitted'){
      setTimeout(() => {
        document.querySelectorAll('input').forEach(e=>{
          e.setAttribute('disabled','true')
        });
        document.querySelectorAll('select').forEach(ele=>{
          ele.setAttribute('disabled','true')
        });
        document.querySelectorAll('textarea').forEach(ele=>{
          ele.setAttribute('disabled','true')
        });
        if(this.taskData.status=='approved'){
          this.taskForm.controls.inchargeremarks.setValue(this.taskData.inchargeremarks);
        }else{
          this.taskForm.controls.inchargeremarks.enable();
        }
      }, 100);
    }
  }
}
