import { Component } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {

  userdata : any;

  constructor(private apiService:ApiService){
    this.userdata = JSON.parse(localStorage.getItem('userdata') || '');
    this.apiService.commonService.setBreacrumb();
  }
}
