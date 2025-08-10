import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  loginForm :any;

  constructor(private apiService:ApiService){}

  ngOnInit():void{
    this.loginForm = new FormGroup({
      uname : new FormControl('', [Validators.required]),
      upass : new FormControl('', [Validators.required, Validators.minLength(6)])
    })
  }

  submitLogin(){
    let json = {
      username : this.loginForm.value.uname,
      password : this.loginForm.value.upass,
    }

    this.apiService.dataLogin(json).subscribe((res:any)=>{
      console.log(res);
      if(res.status=='success'){
        localStorage.setItem('role', res['role']);
        localStorage.setItem('token', res['token']);
        if(res['role']=='admin'){
          this.apiService.routeToPage('/employees');
        }else{
          localStorage.setItem('userdata', JSON.stringify(res['data']));
          this.apiService.routeToPage('/home/dashboard');
        }
      }
    },err=>{
      console.log(err);
      alert('invalid credential');
    })
  }
}
