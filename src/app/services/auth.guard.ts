import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {

  let role = localStorage.getItem('role');
  let url = state.url;

  if(role=='admin' && url.includes('employee')){
    return true;
  }else if(role=='incharge' && url.includes('dashoboard')){
    return true;
  }else if(role=='associate' && url.includes('dashoboard')){
    return true;
  }else{
    return false;
  }
};
