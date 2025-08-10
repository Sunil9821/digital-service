import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './pages/login/login.component';
import { HeaderComponent } from './common/header/header.component';
import { CustomPipe } from './services/custom.pipe';
import { CustomInterceptor } from './services/custom.interceptor';
import { FooterComponent } from './common/footer/footer.component';
import { MainPanelComponent } from './main-panel/main-panel.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { SidePanelComponent } from './common/side-panel/side-panel.component';
import { BreadcrumbComponent } from './common/breadcrumb/breadcrumb.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { ChangePasswordComponent } from './pages/change-password/change-password.component';
import { NewTaskComponent } from './pages/new-task/new-task.component';
import { UpdateTaskComponent } from './pages/update-task/update-task.component';
import { NewEmployeeComponent } from './pages/new-employee/new-employee.component';
import { EmployeesComponent } from './pages/employees/employees.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    HeaderComponent,
    CustomPipe,
    FooterComponent,
    MainPanelComponent,
    DashboardComponent,
    SidePanelComponent,
    BreadcrumbComponent,
    ProfileComponent,
    ChangePasswordComponent,
    NewTaskComponent,
    UpdateTaskComponent,
    NewEmployeeComponent,
    EmployeesComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule, 
    FormsModule,
    HttpClientModule,
    RouterModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass:CustomInterceptor, multi:true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
