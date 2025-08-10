import { Component } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.scss']
})
export class EmployeesComponent {

  tableData :any;
  constructor(private apiService:ApiService){
    this.apiService.commonService.setBreacrumb();
  }
  
  ngOnInit():void{
    this.getEmployeeList();
  }

  getEmployeeList(){
    let url = `getAllEmployees`;
    this.apiService.dataGet(url).subscribe((res:any)=>{
      console.log(res);
      if(res.status=='success' && res['data'].length>0){
        this.tableData = res['data']; 
      }
    },err=>{
      console.log(err);
    })
  }

  searchEmployees(event:any){
    console.log(event.target.value);

    // let url = `searchEmployees/${event.target.value}`;
    let url = `searchEmployees?searchText=${event.target.value}`;
    this.apiService.dataGet(url).subscribe((res:any)=>{
      console.log(res);
      if(res.status=='success' && res['data'].length>0){
        this.tableData = res['data']; 
      }else{
        this.tableData = [];
      }
    },err=>{
      console.log(err);
    })
  }
  
  addEmployee(){
    this.apiService.commonService.employeeMode = 'new';
    this.apiService.routeToPage('/employees/new-employee');
  }

  editOrView(employeedata?:any, action?:any){
    console.log('editOrView', action);
    this.apiService.commonService.employeeMode = action;
    this.apiService.commonService.employeeData = employeedata;
    this.apiService.routeToPage('/employees/employee');
  }

  bulkUpload(){
    document.getElementById('upload')?.click();
  }

  bulkUploadFile(event?:any){
    console.log(event.target.files);

    let file = event.target.files[0];

    let formdata = new FormData();
    formdata.append('file', file, file.name);

    let url = `uploadFile`;
    this.apiService.dataPost(url, formdata).subscribe(res=>{
      console.log(res);
    },err=>{
      console.log(err);
    })
  }

  downloadFile(){
    let filename = `Vacancies.xls`;
    // let filename = `2e59dd3ab0f81616623d811e67225c00`;
    let url = `downloadFile/${filename}`;

    this.apiService.dataGetAttach(url).subscribe((blob:any)=>{
      console.log(blob);
      let a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();      
    },err=>{
      console.log(err);      
    })
  }

  goToPage(pageno?:any){
    console.log(pageno);

    let limit = 3;

    let url = `getEmployees?limit=${limit}&page=${pageno}`;
    this.apiService.dataGet(url).subscribe((res:any)=>{
      console.log(res);
      if(res.status=='success' && res['data'].length>0){
        this.tableData = res['data']; 
      }
    },err=>{
      console.log(err);
    })
  }

  previousPage(){
    console.log('previousPage');
  }

  nextPage(){
    console.log('nextPage');
  }

  jumpToPage(event?:any){
    console.log(event.target.value);
  }
}
