import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { ApiService } from './api.service';


@Injectable()
export class CustomInterceptor implements HttpInterceptor {

  constructor(private apiService:ApiService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    let token = localStorage.getItem('token');
    if(token){
      request = request.clone({
        setHeaders : {
          'Authorization' : `Bearer ${token}`,
          'Uid': 'My Project'
        }
      })
    }
    return next.handle(request).pipe(
      catchError((error) => {

        if(error.status === 401) {
          alert(error.error.message);
          this.apiService.routeToPage('');
        }
        return throwError(error);
      })
    )
  }
}
