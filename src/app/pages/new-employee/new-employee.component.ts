import { Component } from '@angular/core';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-new-employee',
  templateUrl: './new-employee.component.html',
  styleUrls: ['./new-employee.component.scss']
})
export class NewEmployeeComponent {

  mode :any = 'new';  
  employeeData :any;
  emplpoyeeForm :any;

  constructor(private apiService:ApiService){
    this.apiService.commonService.setBreacrumb();
  }

  ngOnInit():void{
    this.loadEmployeeForm();
    this.mode = this.apiService.commonService.employeeMode;
    if(this.mode != 'new'){
      this.employeeData = this.apiService.commonService.employeeData;
      this.fillEmployeeForm();
    }
  }
  
  loadEmployeeForm(){
    this.emplpoyeeForm = new FormGroup({
      firstname : new FormControl('', [Validators.required]),
      lastname : new FormControl('', [Validators.required]),
      username : new FormControl('', [Validators.required]),
      role : new FormControl('', [Validators.required]),
      dob : new FormControl('', [Validators.required]),
      doj : new FormControl('', [Validators.required]),
      gender : new FormControl('', [Validators.required]),
      mobile : new FormControl('', [Validators.required]),
      email : new FormControl('', [Validators.required]),
      martial : new FormControl('', [Validators.required]),
      aadhar : new FormControl('', [Validators.required]),
      attach : new FormControl(''),
    })
  }
  

  checkUsername(event?:any){
    console.log('checkUsername', event.target.value);

    // let url = `checkUsernameExist?username=${event.target.value}`;
    let url = `checkUsernameExist/${event.target.value}`;
    this.apiService.dataGet(url).subscribe((res:any)=>{
      console.log(res);
      if(res && res['userExist']==true){
        alert('User already exist');
      }
    },err=>{
      console.log(err);
    })
  }

  addNewEmployee(){
    let url = `newEmployee`;
    let json :any = {
      firstname : this.emplpoyeeForm.controls.firstname.value,
      lastname : this.emplpoyeeForm.controls.lastname.value,
      username : this.emplpoyeeForm.controls.username.value,
      dob : this.emplpoyeeForm.controls.dob.value,
      doj : this.emplpoyeeForm.controls.doj.value,
      gender : this.emplpoyeeForm.controls.gender.value,
      role : this.emplpoyeeForm.controls.role.value,
      mobile : this.emplpoyeeForm.controls.mobile.value,
      email : this.emplpoyeeForm.controls.email.value,
      martial : this.emplpoyeeForm.controls.martial.value,
      aadhar : this.emplpoyeeForm.controls.aadhar.value,
    }
    if(this.mode == 'edit'){
      json.eid = this.employeeData.eid;
      json.username = this.employeeData.username
    }

    this.apiService.dataPost(url, json).subscribe((res:any)=>{
      console.log(res);
      if(res.status && res.status=='success'){
        alert(res.message);
        this.apiService.routeToPage('/employees');
      }
    },err=>{
      console.log(err);
      alert(err.error.message);
    })
  }

  fillEmployeeForm(){
    console.log('fillEmployeeForm');

    this.emplpoyeeForm.controls.firstname.setValue(this.employeeData.firstname);
    this.emplpoyeeForm.controls.lastname.setValue(this.employeeData.lastname);
    this.emplpoyeeForm.controls.username.setValue(this.employeeData.username);
    this.emplpoyeeForm.controls.role.setValue(this.employeeData.role);
    this.emplpoyeeForm.controls.dob.setValue(this.employeeData.dob);
    this.emplpoyeeForm.controls.gender.setValue(this.employeeData.gender);
    this.emplpoyeeForm.controls.mobile.setValue(this.employeeData.mobile);
    this.emplpoyeeForm.controls.email.setValue(this.employeeData.email);
    this.emplpoyeeForm.controls.doj.setValue(this.employeeData.doj);
    this.emplpoyeeForm.controls.martial.setValue(this.employeeData.martial);
    this.emplpoyeeForm.controls.aadhar.setValue(this.employeeData.aadhar);

    this.emplpoyeeForm.controls.username.disable();
    if(this.mode == 'view'){
      setTimeout(() => {
        document.querySelectorAll('input').forEach(e=>{
          e.setAttribute('disabled','true')
        });
        document.querySelectorAll('select').forEach(ele=>{
          ele.setAttribute('disabled','true')
        });
      }, 100);
    }
  }

}
