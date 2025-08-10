import { Component } from '@angular/core';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from 'src/app/services/api.service';
import * as moment from 'moment';

@Component({
  selector: 'app-update-task',
  templateUrl: './update-task.component.html',
  styleUrls: ['./update-task.component.scss']
})
export class UpdateTaskComponent {

  taskForm :any;
  mode :any;
  taskData :any;
  userdata :any;

  constructor(private apiService:ApiService){
    this.userdata = JSON.parse(localStorage.getItem('userdata') || '');
    this.apiService.commonService.setBreacrumb();
  }

  ngOnInit():void{
    this.loadTaskForm();
    this.mode = this.apiService.commonService.taskMode;
    this.taskData = this.apiService.commonService.taskData;
    setTimeout(() => {
      this.fillTaskForm();
    }, 0);
  }
  
  loadTaskForm(){
    this.taskForm = new FormGroup({
      assigned : new FormControl('', [Validators.required]),
      taskdate : new FormControl('', [Validators.required]),
      tasktype : new FormControl('', [Validators.required]),
      priority : new FormControl('', [Validators.required]),
      description : new FormControl('', [Validators.required]),
      remarks : new FormControl('', [Validators.required]),
      status : new FormControl('', [Validators.required]),
      charge : new FormControl('', [Validators.required]),
      attach : new FormControl(''),
    })
  }

  fillTaskForm(){
    console.log('fillTaskForm');
    
    this.taskForm.controls.assigned.setValue(this.taskData.assignuser);
    this.taskForm.controls.taskdate.setValue(this.taskData.taskdate);
    this.taskForm.controls.tasktype.setValue(this.taskData.tasktype);
    this.taskForm.controls.priority.setValue(this.taskData.priority);
    this.taskForm.controls.description.setValue(this.taskData.description);
    this.taskForm.controls.status.setValue(this.taskData.status);

    if(this.taskData.status == 'submitted' || this.taskData.status == 'approved'){
      this.mode = 'view';
      this.taskForm.controls.remarks.setValue(this.taskData.remarks);
      this.taskForm.controls.charge.setValue(this.taskData.charge);
      this.taskForm.controls.remarks.disable();
      this.taskForm.controls.charge.disable();
      this.taskForm.controls.status.disable();
    }

    setTimeout(() => {
      this.taskForm.controls.assigned.disable();
      this.taskForm.controls.taskdate.disable();
      this.taskForm.controls.tasktype.disable();
      this.taskForm.controls.priority.disable();
      this.taskForm.controls.description.disable();
    }, 0);
  }
  
  submitTask(){
    let url = `newTask`;
    let json = this.taskData;
    json.remarks = this.taskForm.controls.remarks.value;
    json.charge = this.taskForm.controls.charge.value;
    json.status = this.taskForm.controls.status.value;
    json.updatedby = this.userdata.username;
    json.updateddate = moment(new Date).format('YYYY-MM-DD');

    this.apiService.routeToPage('/home/dashboard');
    this.apiService.dataPost(url, json).subscribe((res:any)=>{
      console.log(res);
      if(res.status && res.status=='success'){
        alert(res.messsage);
        this.apiService.routeToPage('/home/dashboard')
      }      
    },err=>{
      console.log(err);
      alert(err.error.message)
    })
  }
}
