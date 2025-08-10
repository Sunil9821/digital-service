import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { MainPanelComponent } from './main-panel/main-panel.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { ChangePasswordComponent } from './pages/change-password/change-password.component';
import { NewTaskComponent } from './pages/new-task/new-task.component';
import { UpdateTaskComponent } from './pages/update-task/update-task.component';
import { NewEmployeeComponent } from './pages/new-employee/new-employee.component';
import { EmployeesComponent } from './pages/employees/employees.component';
import { authGuard } from './services/auth.guard';

const routes: Routes = [
  { path:'', component:LoginComponent },
  { path:'home', component:MainPanelComponent, children:[
    { path:'', component:DashboardComponent },
    { path:'dashboard', component:DashboardComponent },
    { path:'profile', component:ProfileComponent },
    { path:'change-password', component:ChangePasswordComponent },
    { path:'dashboard/new-task', component:NewTaskComponent },
    { path:'dashboard/task', component:NewTaskComponent },
    { path:'dashboard/update-task', component:UpdateTaskComponent },
  ]},
  { path:'employees', component:MainPanelComponent, canActivate:[authGuard], children:[
    { path:'', component:EmployeesComponent },
    { path:'new-employee', component:NewEmployeeComponent },
    { path:'employee', component:NewEmployeeComponent }
  ]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {useHash:true})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
