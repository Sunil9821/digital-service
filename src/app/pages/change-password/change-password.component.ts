import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, AbstractControl, ValidatorFn, ValidationErrors } from '@angular/forms';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent {

  passForm :any;
  userdata :any;

  constructor(private apiService:ApiService){
    this.userdata = JSON.parse(localStorage.getItem('userdata') || '');
    this.apiService.commonService.setBreacrumb();
  }

  ngOnInit():void{
    this.passForm = new FormGroup({
      old : new FormControl('', [Validators.required]),
      new : new FormControl('', [Validators.required]),
      confirm : new FormControl('', [Validators.required, ])
    }, { validators: this.validatePassword()})
  }

  validatePassword():ValidatorFn{
    return (control: AbstractControl): ValidationErrors | null => {
      const password = control.get('new')?.value;
      const confirmPassword = control.get('confirm')?.value;
  
      return password && confirmPassword && password !== confirmPassword ? { mismatch: true } : null;
    }; 
  }

  submitPassword(){
    let url = `updatePassword`;
    let json = {
      username : this.userdata.username,
      old : this.passForm.value.old,
      new : this.passForm.value.new,
    }

    this.apiService.dataPost(url, json).subscribe((res:any)=>{
      console.log(res);
      if(res.status=='success' && res.message){
        alert(res.message);
      }
      this.apiService.routeToPage('');
    },err=>{
      console.log(err);
      alert(err.message);
    })
  }
}
